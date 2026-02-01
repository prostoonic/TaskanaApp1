import NavIcon from './icons/NavIcon';
import ButtonIcon from './icons/ButtonIcon';
import SunIcon from './icons/SunIcon';
import MoonIcon from './icons/MoonIcon';
import LowPriorityIcon from './icons/LowPriorityIcon';
import MediumPriorityIcon from './icons/MediumPriorityIcon';
import HighPriorityIcon from './icons/HighPriorityIcon';
import CrossIcon from './icons/CrossIcon';
import EditIcon from './icons/EditIcon';
import LoadingIcon from './icons/LoadingIcon';
import CheckIcon from './icons/CheckIcon';
import SortAlphabetDescIcon from './icons/SortAlphabetDescIcon';
import SortAlphabetAscIcon from './icons/SortAlphabetAscIcon';
import SortDateAscIcon from './icons/SortDateAscIcon';
import SortDateDescIcon from './icons/SortDateDescIcon';
import SortUpdatedDescIcon from './icons/SortUpdatedDescIcon';
import SortUpdatedAscIcon from './icons/SortUpdatedAscIcon';
import SortPriorityDescIcon from './icons/SortPriorityDescIcon';
import SortPriorityAscIcon from './icons/SortPriorityAscIcon';
import DropIcon from './icons/DropIcon';
import ShevronIcon from './icons/ShevronIcon';
import DeleteIcon from './icons/DeleteIcon';

export const Icon = ({ icon }) => {
    const iconsMap = {
        DeleteIcon,
        DropIcon,
        NavIcon,
        ButtonIcon,
        SunIcon,
        MoonIcon,
        LowPriorityIcon,
        MediumPriorityIcon,
        HighPriorityIcon,
        CrossIcon,
        EditIcon,
        LoadingIcon,
        CheckIcon,
        ShevronIcon,
        SortAlphabetDescIcon,
        SortAlphabetAscIcon,
        SortDateAscIcon,
        SortDateDescIcon,
        SortUpdatedDescIcon,
        SortUpdatedAscIcon,
        SortPriorityDescIcon,
        SortPriorityAscIcon,
    };

    const IconComponent = iconsMap[icon];

    return IconComponent ? <IconComponent /> : null;
};
