import { customToast } from '@/Common/Components/ShowToast';
import { Button } from '@/components/ui/button';
import Input from '@/components/ui/input/input';
import { useAppDispatch } from '@/Redux/Hooks';
import { useEffect, useState, type FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import * as routes from '@/routes/Index';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SVG from 'react-inlinesvg';
import ProfileUpload from '@/components/ui/profileUpload';
import Loader from '@/components/ui/loader/Loader';
import { createNewTeamMember, setEditTeamMemberRecord, updateTeamMember } from '@/Redux/TeamManagement/Slice';
import { SetTeamMemberFormDefaultValues, TeamMemberFormDefaultValues } from '@/Forms/TeamManagement';
import type { CreateTeamMember, teamManagementUser } from '@/pages/Dashboard/manageTeam/Types';
import { BASE_URL } from '@/Utils/Helpers';

interface props {
  teamRecord?: CreateTeamMember | null;
  onDelete?: (id: number) => void;
}

const TeamManagementForm: FC<props> = ({ teamRecord, onDelete }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const showAlert = useCustomAlert();

  const [profileImage, setProfileImage] = useState<{ url: string | null; fullPath: string | null } | null>(null);
  const [loading, setLoading] = useState(false);

  const teamMemberForm = useForm<any>({
    defaultValues: TeamMemberFormDefaultValues,
    mode: 'onChange',
  });

  const onSubmit = (data: any) => {
    setLoading(true);
    const payload = {
      firstName: data?.name,
      lastName: '',
      email: data?.email ?? '',
      avatar: profileImage?.url ?? '',
    };

    if (data?.userId) {
      dispatch(updateTeamMember({ id: Number(data?.userId), data: payload }))
        .unwrap()
        .then((res: { message: string; data: { userId: number } }) => {
          customToast.success(res.message || 'Team member updated successfully');
          navigate(routes.EditTeam(res.data.userId));
          dispatch(setEditTeamMemberRecord(null));
        })
        .catch((err) => {
          customToast.error(err || 'Failed to update team member');
          teamMemberForm.reset();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      dispatch(createNewTeamMember(payload))
        .unwrap()
        .then((res: { message: string; data: { userId: number } }) => {
          dispatch(setEditTeamMemberRecord(res?.data));
          customToast.success(res.message || 'Team member created successfully');
          teamMemberForm.reset();
          navigate(routes.EditTeam(res.data.userId));
        })
        .catch((err) => {
          customToast.error(err || 'Failed to create team member');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  useEffect(() => {
    if (teamRecord) {
      teamMemberForm.reset(SetTeamMemberFormDefaultValues(teamRecord));
      setProfileImage({
        url: teamRecord?.avatar ? teamRecord.avatar.replace(BASE_URL, '') : '',
        fullPath: teamRecord?.avatar || '',
      });
    }
  }, [teamRecord]);

  const deleteTeamMember = (id: number) => {
    showAlert({
      title: 'Delete Selected Team Member',
      description: 'Are you sure you want to delete selected team member permanently?',
      confirmText: 'Yes',
      cancelText: 'No',
      customLogo: <Icon icon="/icons/trash-2.svg" fill={true} className="text-error-25" />,
      logoClasses: 'bg-error-100 text-error',
      onConfirm: () => {
        if (id) {
          onDelete?.(id);
        }
      },
      classNames: {
        confirmButton: 'customAlterConfirmButton',
        cancelButton: 'customAlterCancelButton',
      },
    });
  };

  return (
    <div>
      {loading && <Loader />}
      <FormProvider {...teamMemberForm}>
        <form onSubmit={teamMemberForm.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 lg:col-span-1 space-y-4">
              {/* basic detail */}
              <Card className="bg-text-950 p-4 border border-text-500">
                <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
                  <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                    <SVG
                      src="/icons/user-primary.svg"
                      className="text-transparent"
                      preProcessor={(code) => {
                        return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
                      }}
                    />
                  </span>
                  <CardTitle className="text-cardHeading">Admin Details</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="flex justify-center">
                    <ProfileUpload onChange={(data) => setProfileImage(data)} value={profileImage} />
                  </div>
                  <div className="space-y-6 mt-8">
                    <div className="flex flex-col xl:flex-row gap-4">
                      <Input
                        type="text"
                        name="name"
                        label="Name"
                        placeholder="Enter admin full name"
                        icon={<Icon icon="/icons/user-gray.svg" className="w-6 h-6" stroke={true} />}
                        iconPosition="left"
                        classNames="border border-text-500 placeholder:text-text-25"
                        labelClassName="bg-text-950 text-textLight-950"
                        allowAsterisk={true}
                        rules={{ required: 'Team member name is required' }}
                      />
                      <Input
                        type="text"
                        name="email"
                        readOnly={teamRecord ? true : false}
                        label="Email"
                        placeholder="Enter admin email"
                        icon={<Icon icon="/icons/gmail-gray.svg" className="w-6 h-6" stroke={true} />}
                        iconPosition="left"
                        classNames="border border-text-500 placeholder:text-text-25"
                        labelClassName="bg-text-950 text-textLight-950"
                        allowAsterisk={true}
                        rules={{
                          required: 'Email is not correct, please check.',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Email is not correct, please check.',
                          },
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="col-span-2 lg:col-span-1 space-y-4"></div>
            {/* action */}
            <div className="flex">
              <div className="flex gap-3">
                {teamRecord ? (
                  <>
                    <Button
                      //  onClick={onUpdate}
                      onClick={teamMemberForm.handleSubmit(onSubmit)}
                      className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5"
                      type="button"
                    >
                      Update Team Member
                    </Button>
                    <Button
                      onClick={() => deleteTeamMember(teamRecord?.userId!)}
                      className="bg-error-500/15 hover:bg-error-800/15 text-error-700 text-base font-medium rounded-full h-[54px] px-5 py-5"
                      type="button"
                    >
                      Delete
                    </Button>
                  </>
                ) : (
                  <Button className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5" type="submit">
                    Add Team Member
                  </Button>
                )}
                <Button
                  type="button"
                  onClick={() => navigate(routes.ManageTeam())}
                  className="bg-text-700 hover:bg-text-800 text-textLight-25 text-base font-medium rounded-full h-[54px] px-5 py-5"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default TeamManagementForm;
