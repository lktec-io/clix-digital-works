/**
 * Stationery asset & equipment inventory schema. Additive only: creates new
 * tables (CREATE TABLE IF NOT EXISTS) and seeds one counter row with INSERT
 * IGNORE. It never alters, drops or reads an existing CRM/finance table, so it
 * is safe to run on every boot, after the CRM migrations.
 *
 * Design notes
 * - `asset_code` (CLIX-ST-000001) is issued by the server from
 *   `stationery_sequences`, inside the same transaction as the insert, and is
 *   UNIQUE in the database. Codes are never reused, even after a deletion.
 * - `qr_payload` is written once at registration and no update statement in
 *   the API touches it (nor `asset_code`), so editing an asset can never
 *   change what its printed QR label points to.
 * - Condition (physical state) and status (operational state) are separate
 *   columns. `asset_condition` avoids the reserved word CONDITION.
 * - Values are VARCHAR validated against constants/stationery.js.
 * - Stock-take history is append-only in `stationery_asset_verifications`;
 *   the latest verification is mirrored on the asset for fast list filters.
 * - Marking an asset Missing or Retired never deletes it. Permanent deletion
 *   is only offered for a record registered by mistake (no stock-take
 *   history), so foreign keys stay RESTRICT.
 */

const TABLE_OPTS = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';

const STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS stationery_sequences (
    name       VARCHAR(30) NOT NULL PRIMARY KEY,
    seq_value  INT UNSIGNED NOT NULL DEFAULT 0
  ) ${TABLE_OPTS}`,

  `INSERT IGNORE INTO stationery_sequences (name, seq_value) VALUES ('asset', 0)`,

  `CREATE TABLE IF NOT EXISTS stationery_assets (
    id                INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    asset_code        VARCHAR(20)  NOT NULL,
    qr_payload        VARCHAR(255) NOT NULL,
    name              VARCHAR(190) NOT NULL,
    category          VARCHAR(30)  NOT NULL,
    tracking          VARCHAR(12)  NOT NULL DEFAULT 'individual',
    quantity          INT UNSIGNED NOT NULL DEFAULT 1,
    asset_condition   VARCHAR(12)  NOT NULL DEFAULT 'good',
    status            VARCHAR(12)  NOT NULL DEFAULT 'active',
    brand             VARCHAR(100) NULL,
    model             VARCHAR(100) NULL,
    serial_number     VARCHAR(100) NULL,
    purchase_date     DATE NULL,
    purchase_cost     DECIMAL(14,2) NULL,
    location          VARCHAR(190) NULL,
    supplier          VARCHAR(190) NULL,
    notes             TEXT NULL,
    last_verified_at  TIMESTAMP NULL,
    last_verified_by  VARCHAR(100) NULL,
    last_verification VARCHAR(12) NULL,
    created_by        VARCHAR(100) NULL,
    created_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_stationery_assets_code (asset_code),
    INDEX idx_stationery_assets_status (status),
    INDEX idx_stationery_assets_category (category),
    INDEX idx_stationery_assets_condition (asset_condition),
    INDEX idx_stationery_assets_serial (serial_number),
    INDEX idx_stationery_assets_name (name),
    INDEX idx_stationery_assets_verified (last_verified_at),
    INDEX idx_stationery_assets_created (created_at),
    CONSTRAINT chk_stationery_assets_qty CHECK (quantity >= 1 AND (tracking = 'bulk' OR quantity = 1)),
    CONSTRAINT chk_stationery_assets_cost CHECK (purchase_cost IS NULL OR purchase_cost >= 0)
  ) ${TABLE_OPTS}`,

  `CREATE TABLE IF NOT EXISTS stationery_asset_verifications (
    id                 INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    asset_id           INT UNSIGNED NOT NULL,
    result             VARCHAR(12)  NOT NULL,
    condition_observed VARCHAR(12)  NULL,
    counted_quantity   INT UNSIGNED NULL,
    location_observed  VARCHAR(190) NULL,
    notes              VARCHAR(500) NULL,
    verified_by        VARCHAR(100) NULL,
    verified_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_stationery_verif_asset (asset_id, verified_at),
    INDEX idx_stationery_verif_date (verified_at),
    CONSTRAINT fk_stationery_verif_asset FOREIGN KEY (asset_id) REFERENCES stationery_assets (id) ON DELETE RESTRICT
  ) ${TABLE_OPTS}`,

  `CREATE TABLE IF NOT EXISTS stationery_asset_events (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    asset_id    INT UNSIGNED NOT NULL,
    action      VARCHAR(40)  NOT NULL,
    description VARCHAR(500) NOT NULL,
    actor       VARCHAR(100) NULL,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_stationery_events_asset (asset_id, created_at),
    CONSTRAINT fk_stationery_events_asset FOREIGN KEY (asset_id) REFERENCES stationery_assets (id) ON DELETE RESTRICT
  ) ${TABLE_OPTS}`,
];

export async function runStationeryMigrations(pool) {
  for (const sql of STATEMENTS) {
    await pool.query(sql);
  }
}
