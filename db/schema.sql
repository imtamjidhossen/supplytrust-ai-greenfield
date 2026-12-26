-- SupplyTrust AI — PostgreSQL schema (migration 001)
-- Production persistence target. The deployed demo runs on seeded state +
-- browser persistence + API-route validation because no hosted Postgres
-- credentials were provided for this build; apply this schema to provision it.
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE roles (id text PRIMARY KEY, name text NOT NULL UNIQUE);
CREATE TABLE permissions (id text PRIMARY KEY, name text NOT NULL UNIQUE);
CREATE TABLE role_permissions (role_id text REFERENCES roles(id), permission_id text REFERENCES permissions(id), PRIMARY KEY(role_id,permission_id));
CREATE TABLE users (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email citext UNIQUE NOT NULL, name text NOT NULL, role_id text REFERENCES roles(id), created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE categories (id text PRIMARY KEY, name text NOT NULL UNIQUE, mandatory_documents text[] NOT NULL);
CREATE TABLE vendors (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, category_id text REFERENCES categories(id), status text NOT NULL CHECK (status IN ('Invited','In onboarding','Under review','Approved','Approved with conditions','Suspended','Rejected','Expired')), city text, country text, contact_name text, contact_email text, spend_bdt numeric(18,2) NOT NULL DEFAULT 0, requested_by uuid REFERENCES users(id), reviewer_id uuid REFERENCES users(id), owner_id uuid REFERENCES users(id), bank_name text, bank_account_masked text, bank_verified boolean NOT NULL DEFAULT false, payment_ready boolean NOT NULL DEFAULT false, decision_reason text, created_at timestamptz NOT NULL DEFAULT now(), approved_at timestamptz);
CREATE INDEX vendors_status_idx ON vendors(status);
CREATE TABLE contacts (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), vendor_id uuid REFERENCES vendors(id) ON DELETE CASCADE, name text, email text, phone text);
CREATE TABLE documents (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), vendor_id uuid REFERENCES vendors(id) ON DELETE CASCADE, type text NOT NULL, status text NOT NULL CHECK (status IN ('Missing','Uploaded','Verified','Rejected','Expiring within 30 days','Expired')), issued_on date, expires_on date, storage_key text, file_name text, size_bytes bigint, reviewer_note text, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX documents_vendor_idx ON documents(vendor_id); CREATE INDEX documents_expiry_idx ON documents(expires_on);
CREATE TABLE document_versions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), document_id uuid REFERENCES documents(id) ON DELETE CASCADE, version int NOT NULL, storage_key text, uploaded_by uuid REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(document_id,version));
CREATE TABLE verification_records (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), document_id uuid REFERENCES documents(id), verifier_id uuid REFERENCES users(id), decision text CHECK (decision IN ('Verified','Rejected')), note text, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE questionnaires (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), vendor_id uuid REFERENCES vendors(id) ON DELETE CASCADE, version int NOT NULL DEFAULT 1);
CREATE TABLE questions (id text PRIMARY KEY, topic text NOT NULL, prompt text NOT NULL, critical boolean NOT NULL DEFAULT false);
CREATE TABLE answers (questionnaire_id uuid REFERENCES questionnaires(id) ON DELETE CASCADE, question_id text REFERENCES questions(id), answer text CHECK (answer IN ('yes','no','unanswered')), evidence text, reviewer_comment text, PRIMARY KEY(questionnaire_id,question_id));
CREATE TABLE risk_assessments (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), vendor_id uuid REFERENCES vendors(id) ON DELETE CASCADE, total numeric(5,1) NOT NULL, band text NOT NULL, model_version text NOT NULL, explanation text, calculated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE score_components (assessment_id uuid REFERENCES risk_assessments(id) ON DELETE CASCADE, component text NOT NULL, points numeric(5,1) NOT NULL, max_points numeric(5,1) NOT NULL, PRIMARY KEY(assessment_id,component));
CREATE TABLE risk_flags (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), vendor_id uuid REFERENCES vendors(id) ON DELETE CASCADE, flag text NOT NULL, severity text NOT NULL, resolved_at timestamptz);
CREATE TABLE bank_change_requests (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), vendor_id uuid REFERENCES vendors(id), requested_by uuid REFERENCES users(id), old_account_masked text, new_account_masked text, bank_name text, reason text, status text NOT NULL CHECK (status IN ('Pending verification','Verified','Rejected','Frozen')), created_at timestamptz NOT NULL DEFAULT now(), CHECK (requested_by IS NOT NULL));
CREATE TABLE bank_verification_records (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), change_id uuid REFERENCES bank_change_requests(id), verifier_id uuid REFERENCES users(id), decision text CHECK (decision IN ('Verified','Rejected')), note text, created_at timestamptz NOT NULL DEFAULT now());
-- Segregation of duties enforced in service layer + trigger in production:
-- verifier_id must differ from bank_change_requests.requested_by.
CREATE TABLE contracts (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), vendor_id uuid REFERENCES vendors(id), title text NOT NULL, value numeric(18,2), currency text CHECK (currency IN ('BDT','USD')), starts_on date, ends_on date, notice_days int, payment_terms text, liability_cap numeric(18,2), termination text, governing_law text, auto_renew boolean NOT NULL DEFAULT false, review_state text NOT NULL DEFAULT 'Pending human confirmation');
CREATE TABLE contract_extractions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), contract_id uuid REFERENCES contracts(id) ON DELETE CASCADE, field text NOT NULL, value text, source_sentence text, page_ref text, confidence numeric, confirmed_by uuid REFERENCES users(id));
CREATE TABLE renewal_events (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), vendor_id uuid REFERENCES vendors(id), kind text, label text, expires_on date, bucket text, dedupe_key text UNIQUE NOT NULL);
CREATE TABLE tasks (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), vendor_id uuid REFERENCES vendors(id), title text NOT NULL, description text, priority text, owner_id uuid REFERENCES users(id), due_on date, status text NOT NULL, source text, evidence_required text, evidence text, dedupe_key text UNIQUE, created_at timestamptz NOT NULL DEFAULT now(), closed_at timestamptz);
CREATE TABLE evidence (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), task_id uuid REFERENCES tasks(id), vendor_id uuid REFERENCES vendors(id), note text NOT NULL, storage_key text, created_by uuid REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE ai_agent_runs (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), agent text NOT NULL, trigger text, input_summary text, output text, confidence numeric, source_refs text[], human_review_status text NOT NULL DEFAULT 'Pending human review', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE audit_events (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor_id text NOT NULL, action text NOT NULL, detail text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
-- Append-only: revoke UPDATE/DELETE from application role in production.
REVOKE UPDATE, DELETE ON audit_events FROM PUBLIC;
CREATE TABLE notifications (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid REFERENCES users(id), message text NOT NULL, read_at timestamptz, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE system_config (key text PRIMARY KEY, value jsonb NOT NULL);
