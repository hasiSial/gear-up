import api from '../Api';

export const getDisciplineDataHandler = async () => {
  return api.get('admin/disciplines');
};

//create admin setting discipline
export const createAdminSettingDisciplineHandler = async (data: any) => {
  return api.post('admin/disciplines', data);
};

//update admin setting discipline
export const updateAdminSettingDisciplineHandler = async (id: number, data: any) => {
  return api.patch(`admin/disciplines/${id}`, data);
};

//delete admin setting discipline
export const deleteAdminSettingDisciplineHandler = async (id: number) => {
  return api.delete(`admin/disciplines/${id}`);
};
