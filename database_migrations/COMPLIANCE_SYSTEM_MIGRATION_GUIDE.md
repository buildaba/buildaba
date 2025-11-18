# Compliance System Migration Guide

This guide will help you set up the expanded compliance system with two powerful widgets:

1. **Compliance Operating System** - 5 sections (Practice Launch is free, others are paid)
2. **Audit Defense Toolkit** - 6 sections (entirely paid tier)

## Step 1: Run the Extension Migration

This adds the hierarchical structure to support systems, sections, and categories.

```sql
-- Copy and paste this into Supabase SQL Editor
```

Run the contents of: `database_migrations/extend_compliance_hierarchy.sql`

## Step 2: Seed Compliance Operating System Content

This adds 4 new sections to complement your existing Practice Launch Assistant:

- Section 2: Scope & Ethics Guardrails Pack (paid)
- Section 3: Client Agreements & Money Systems Pack (paid)
- Section 4: HIPAA-Ready Operations Kit (paid)
- Section 5: Records & Retention Basics Pack (paid)

```sql
-- Copy and paste this into Supabase SQL Editor
```

Run the contents of: `database_migrations/seed_compliance_operating_system.sql`

## Step 3: Seed Audit Defense Toolkit Content

This adds the entirely new Audit Defense Toolkit with 6 sections:

- Section 1: Payer & Credentialing Kit
- Section 2: Medicaid & Insurance Audit Prep Kit
- Section 3: Clinical Documentation Standards Pack
- Section 4: Supervision Risk Management Pack
- Section 5: Staff & RBT Compliance Pack
- Section 6: Incident & Complaint Response Pack

```sql
-- Copy and paste this into Supabase SQL Editor
```

Run the contents of: `database_migrations/seed_audit_defense_toolkit.sql`

## Verification

After running all migrations, you can verify the setup:

```sql
-- Check that systems and sections are created
SELECT
  system,
  section,
  tier_requirement,
  COUNT(*) as categories_count
FROM compliance_content
WHERE status = 'active'
GROUP BY system, section, tier_requirement
ORDER BY system, display_order;
```

You should see:

- `compliance_operating_system` with 5 sections (1 free, 4 paid)
- `audit_defense_toolkit` with 6 sections (all paid)

## What's New

### For Free Tier Users

- Access to complete Practice Launch Assistant (5 categories)
- Preview of 4 additional compliance sections (locked)
- View of Audit Defense Toolkit overview (locked)

### For Paid Tier Users

- Full access to all 5 Compliance Operating System sections
- Full access to all 6 Audit Defense Toolkit sections
- Progress tracking across all 100+ compliance steps
- Downloadable templates and checklists

## Troubleshooting

### Issue: "Column already exists" error

Solution: The migration files include `IF NOT EXISTS` checks, so this shouldn't happen. If it does, the columns already exist and you can skip to the next step.

### Issue: "Unique constraint violation"

Solution: The seed files use `ON CONFLICT DO NOTHING`, so duplicate content will be safely skipped.

### Issue: Content not showing up

Solution: Check that:

1. All three SQL files have been run
2. Your state is set correctly (currently seeded for FL only)
3. Clear your browser cache and reload

## Next Steps

After migration:

1. Restart your dev server
2. Visit `/dashboard` to see both widgets in the sidebar
3. Click through the accordions to explore the content
4. Try `/compliance-system` for the full Compliance Operating System page
5. Try `/audit-defense` for the full Audit Defense Toolkit page
