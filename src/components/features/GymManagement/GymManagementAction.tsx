import { Button } from '@/components/ui/button';
import type { FC } from 'react';

interface GymManagementActionProps {
  gymStatus?: string;
  id?: string | number;
  editing: boolean;
  setEditing: (value: boolean) => void;
  onSubmit: () => void;
  onUpdate: () => void;
  onDelete?: () => void;
}

const GymManagementAction: FC<GymManagementActionProps> = ({ gymStatus, id, editing, setEditing, onSubmit, onDelete, onUpdate }) => {
  return (
    <div>
      {
        gymStatus === 'Draft' || !id ? (
          <div className="flex gap-3">
            <Button onClick={onSubmit} className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5" type="button">
              Add Gym
            </Button>
            <Button className="bg-text-700 hover:bg-text-800 text-textLight-25 text-base font-medium rounded-full h-[54px] px-5 py-5" type="button">
              Cancel
            </Button>
          </div>
        ) : (
          <div className="mt-4 flex justify-start items-center gap-2">
            <Button onClick={onUpdate} className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5" type="button">
              Update Gym
            </Button>
            <Button onClick={onDelete} className="bg-primary-800/15 hover:bg-primary-800/10 text-primary-800 text-base font-medium rounded-full h-[54px] px-5 py-5" type="button">
              Delete Gym
            </Button>
            <Button
              onClick={() => setEditing(false)}
              className="bg-text-700 hover:bg-text-800 text-textLight-25 text-base font-medium rounded-full h-[54px] px-5 py-5"
              type="button"
            >
              Cancel
            </Button>
          </div>
        )
        // : (
        //   <div className="mt-4 flex justify-start items-center gap-2">
        //     <Button onClick={() => setEditing(true)} type="button" className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5">
        //       Edit Gym
        //     </Button>
        //     <Button onClick={onDelete} type="button" className="bg-error-500/15 hover:bg-error-800/15 text-error-700 text-base font-medium rounded-full h-[54px] px-5 py-5">
        //       Delete Gym
        //     </Button>
        //   </div>
        // )
      }
    </div>
  );
};

export default GymManagementAction;
