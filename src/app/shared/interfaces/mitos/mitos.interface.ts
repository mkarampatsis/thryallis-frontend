export interface IMitos {
  org_owner: { id: string; name: string };
  provision_org_owner_directory: [{ id: string; title: { el: string } }];
  service_id: string;
  description: string;
  official_title: string;
  alternative_titles: string[];
  application_type: string;
  application_submission_type: string[];
}
