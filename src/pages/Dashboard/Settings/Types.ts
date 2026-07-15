export interface SettingUserInfo {
  name: string;
  email: string;
  role: string;
  avatar: string;
}

export interface UserRole {
  roleId: number;
  name: string;
  isActive: boolean;
}

export interface BasicSettingsResponse {
  userId: number;
  firstName?: string;
  lastName?: string;
  name?: string;
  email: string;
  phone: string;
  avatar: string;
  role: UserRole;
}

export interface SettingDiscipline {
  disciplineId: number;
  disciplineName: string;
  icon: string;
}

export interface MetaSettingResponse {
  user: BasicSettingsResponse;
  disciplines: SettingDiscipline;
}
