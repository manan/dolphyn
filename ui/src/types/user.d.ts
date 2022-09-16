export interface UserObject {
  userId: string;
  orgId: string;
  email: string;
  fname: string;
  lname: string;
  organization: string;
  isDeleted: boolean;
  status: string;
  membership: string;
  profilePhotoUrl: string;
  createdAt: Date;
  updatedAt: Date;
  onboardedAt: Date;
}

export interface OrganizationObject {
  orgId: string;
  orgName: string;
  createdAt: Date;
  updatedAt: Date;
}
