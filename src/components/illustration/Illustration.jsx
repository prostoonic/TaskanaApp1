import TaskImg from './illustrations/TaskImg';
import SideImg from './illustrations/SideImg';

export const Illustration = ({ illustration }) => {
    switch (illustration) {
        case 'TaskImg':
            return <TaskImg />;
        case 'SideImg':
            return <SideImg />;
    }
};
