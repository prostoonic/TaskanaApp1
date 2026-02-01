function getPriorityCn(priority) {
    let priorityClass = '';
    switch (priority) {
        case 1:
            priorityClass = 'lowPriority';
            break;
        case 2:
            priorityClass = 'mediumPriority';
            break;
        case 3:
            priorityClass = 'highPriority';
            break;
        default:
            priorityClass = 'lowPriority';
    }
    return priorityClass;
}

export default getPriorityCn;
