import { toolTarget } from "../utils/gameData.js";
import { baseItem, isListed, ofCategory, ref } from "../utils/items.js";

export const getTools = () =>
    ofCategory("tool").map(item => {
        const target = toolTarget(item);
        return {
            ...baseItem(item),
            tool_type: item.tool?.type ?? null,
            target: target && isListed(target) ? ref(target) : null,
        };
    });
