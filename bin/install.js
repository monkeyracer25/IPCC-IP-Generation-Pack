#!/usr/bin/env node
import inquirer from "inquirer";
import fs from "fs";
import path from "path";

async function main() {
  console.log("🚀 IPCC BMAD Pack Installer");

  const answers = await inquirer.prompt([
    { name: "clientSlug", message: "Client slug (e.g. acme-co):" },
    { name: "clientName", message: "Client full name:" },
    { name: "basePath", message: "Directory path for client workspace:", default: process.cwd() },
    { name: "supabaseUrl", message: "Supabase project URL:" },
    { name: "supabaseKey", message: "Supabase API key:" }
  ]);

  const baseDir = path.join(answers.basePath, answers.clientSlug);

  const dirs = [
    "User Uploads",
    "Documentation/IN PROCESS",
    "Documentation/COMPLETED",
    ".ipcc"
  ];
  dirs.forEach(d => fs.mkdirSync(path.join(baseDir, d), { recursive: true }));

  fs.writeFileSync(
    path.join(baseDir, ".ipcc", "client.json"),
    JSON.stringify({
      slug: answers.clientSlug,
      name: answers.clientName,
      created_at: new Date().toISOString()
    }, null, 2)
  );

  fs.writeFileSync(
    path.join(baseDir, ".ipcc", "supabase.json"),
    JSON.stringify({
      project_url: answers.supabaseUrl,
      key: answers.supabaseKey
    }, null, 2)
  );

  // Initialise governance control register CSV
  const controlRegisterPath = path.join(baseDir, ".ipcc", "control_register.csv");
  if (!fs.existsSync(controlRegisterPath)) {
    fs.writeFileSync(
      controlRegisterPath,
      [
        "timestamp,client,phase,document,agent,status,reviewer,decision,deviations,notes,sha256"
      ].join("\n") + "\n",
      { encoding: "utf8" }
    );
  }

  // Initialize IOM personnel roster template
  const personnelRosterPath = path.join(baseDir, ".ipcc", "iom_personnel.json");
  if (!fs.existsSync(personnelRosterPath)) {
    fs.writeFileSync(
      personnelRosterPath,
      JSON.stringify({
        personnel: [
          {
            name: "{{IOM_DIRECTOR_NAME}}",
            title: "Director",
            address: "{{IOM_OFFICE_ADDRESS}}",
            email: "{{EMAIL}}",
            phone: "{{PHONE}}",
            roles: ["Development", "Enhancement", "Protection"],
            start_date: "{{START_DATE}}",
            qualifications: "{{QUALIFICATIONS}}"
          },
          {
            name: "{{IOM_EMPLOYEE_NAME}}",
            title: "IP Manager",
            address: "{{IOM_OFFICE_ADDRESS}}",
            email: "{{EMAIL}}",
            phone: "{{PHONE}}",
            roles: ["Maintenance", "Exploitation"],
            start_date: "{{START_DATE}}",
            qualifications: "{{QUALIFICATIONS}}"
          }
        ],
        premises: {
          address: "{{IOM_OFFICE_ADDRESS}}",
          lease_holder: "IPCC",
          lease_start_date: "{{LEASE_START_DATE}}",
          lease_end_date: "{{LEASE_END_DATE}}",
          utilities_in_name_of: "IPCC",
          office_type: "Physical office (not virtual/serviced office)",
          office_size_sqm: "{{SIZE}}",
          photo_evidence_path: "evidence/office_photos/"
        },
        budgets: {
          annual_payroll_gbp: "{{AMOUNT}}",
          annual_rent_gbp: "{{AMOUNT}}",
          annual_development_gbp: "{{AMOUNT}}",
          annual_professional_fees_gbp: "{{AMOUNT}}",
          total_annual_iom_expenditure_gbp: "{{AMOUNT}}"
        },
        governance: {
          board_meeting_frequency: "Quarterly",
          board_meeting_location: "{{IOM_OFFICE_ADDRESS}}",
          next_board_meeting: "{{DATE}}",
          directors: [
            {
              name: "{{DIRECTOR_1_NAME}}",
              resident_in_iom: true,
              appointment_date: "{{DATE}}"
            },
            {
              name: "{{DIRECTOR_2_NAME}}",
              resident_in_iom: true,
              appointment_date: "{{DATE}}"
            }
          ]
        },
        notes: "Replace all {{PLACEHOLDER}} values with actual data. This roster provides evidence of IOM substance for ESR compliance and DEMPE documentation."
      }, null, 2)
    );
  }

  console.log(`✅ Client workspace initialised at ${baseDir}`);
}

main();
