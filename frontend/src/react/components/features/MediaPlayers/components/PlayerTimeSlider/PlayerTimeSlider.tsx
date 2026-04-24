import { TimeSlider } from '@vidstack/react';

interface PlayerTimeSliderProps {
    classPrefix?: string;
}

export const PlayerTimeSlider = ({ classPrefix = 'vds' }: PlayerTimeSliderProps) => {
    return (
        <TimeSlider.Root className={`${classPrefix}-time-slider`}>
            <TimeSlider.Track className={`${classPrefix}-slider-track`}>
                <TimeSlider.TrackFill className={`${classPrefix}-slider-track-fill ${classPrefix}-slider-track-fill-buffered`} />
                <TimeSlider.Progress className={`${classPrefix}-slider-track-fill ${classPrefix}-slider-progress`} />
                <TimeSlider.TrackFill className={`${classPrefix}-slider-track-fill ${classPrefix}-slider-track-main`} />
            </TimeSlider.Track>
            <TimeSlider.Thumb className={`${classPrefix}-slider-thumb`} />
        </TimeSlider.Root>
    );
};
