import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import NextImage from '@/components/ui/nextImage/NextImage';
import type { Discipline } from '@/pages/Dashboard/manageGym/Types';
import type { FC } from 'react';
import SVG from 'react-inlinesvg';

interface MultiDisciplinesCardsProps {
  disciplines: Discipline[];
  selectedDisciplines: number[];
  setSelectedDisciplines: React.Dispatch<React.SetStateAction<number[]>>;
}

const MultiDisciplinesCards: FC<MultiDisciplinesCardsProps> = ({ disciplines, selectedDisciplines, setSelectedDisciplines }) => {
  return (
    <Card className="bg-text-950 p-4 border border-text-500">
      <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
        <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
          <SVG
            src="/icons/favourite-primary.svg"
            className="text-transparent"
            preProcessor={(code) => {
              return code.replaceAll(/fill=".*?"/g, 'fill="currentColor"');
            }}
          />
        </span>
        <CardTitle className="text-cardHeading">Select Disciplines</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="mt-8 flex flex-wrap gap-2">
          {disciplines.length > 0 ? (
            disciplines.map((item: any, index: number) => {
              const isSelected = selectedDisciplines.includes(item?.disciplineId);

              return (
                <div
                  key={index}
                  onClick={() => {
                    if (isSelected) {
                      // Remove from selection
                      setSelectedDisciplines(selectedDisciplines.filter((id) => id !== item.disciplineId));
                    } else {
                      // Add to selection
                      setSelectedDisciplines([...selectedDisciplines, item.disciplineId]);
                    }
                  }}
                  className={`cursor-pointer w-[48%] 2xl:min-w-[130px] 2xl:max-w-[135px] h-[40px] flex items-center justify-center border p-2 gap-2 rounded-full 
                          ${isSelected ? 'bg-text-700 border-primary-700 text-white' : 'bg-transparent border-text-500 hover:bg-text-700 hover:text-white'}`}
                >
                  <span className="flex-shrink-0">
                    <NextImage image={item?.icon ?? ''} width={16} height={16} classNames="w-[20px] h-[20px]" />
                  </span>
                  <span className="truncate">{item?.disciplineName}</span>
                </div>
              );
            })
          ) : (
            <span className="text-textLight-25 text-sm">No disciplines yet</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MultiDisciplinesCards;
