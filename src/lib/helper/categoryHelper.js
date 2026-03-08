export const buildCategoryChildrenInclude = (depth, selectedStatus) => {
    if (depth === 0) return true;

    return {
        children: {
            where: {
                ...(selectedStatus && {status: selectedStatus}),
            },
            include: buildCategoryChildrenInclude(depth - 1),
        },
    };
};