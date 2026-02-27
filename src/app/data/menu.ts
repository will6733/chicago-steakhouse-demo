export interface MenuItemVariant {
    size: string;
    price: string;
}

export interface MenuItem {
    name: string;
    price?: string;
    description?: string;
    variants?: MenuItemVariant[];
    note?: string;
}

export interface MenuSection {
    title: string;
    subtitle?: string;
    note?: string;
    items: MenuItem[];
}

export const menuMeta = {
    source: "Bob's Steak & Chop House - San Antonio",
    lastUpdated: "February 2026",
    disclaimer: "Menu items and pricing subject to change."
};

/**
 * Replace this data with the accurate menu JSON when provided.
 * Structured to support Name, Price, Description, Variants (size/price).
 */
export const menuData: MenuSection[] = [
    {
        title: "Appetizers",
        items: [
            { name: "Shrimp Cocktail", price: "$24", description: "Jumbo shrimp, classic cocktail sauce, lemon." },
            { name: "Maryland Style Crab Cake", price: "$28", description: "Jumbo lump crab, whole grain mustard sauce." },
            { name: "Fried Calamari", price: "$19", description: "Sweet Thai chili sauce." },
        ]
    },
    {
        title: "Steaks & Chops",
        note: "All steaks are USDA Prime and served with our signature glazed carrot and choice of smashed potatoes, baked potato, or skillet fries.",
        items: [
            {
                name: "Prime Filet Mignon",
                variants: [
                    { size: "9 oz", price: "$68" },
                    { size: "12 oz", price: "$79" },
                    { size: "16 oz", price: "$105" }
                ]
            },
            { name: "Prime Ribeye", price: "$75", description: "16 oz. Highly marbled, exceptionally tender." },
            { name: "Prime Bone-In Kansas City Strip", price: "$85", description: "22 oz. Full-flavored, bone-in cut." },
            { name: "Prime Porterhouse", price: "$115", description: "28 oz. The best of both worlds." },
        ]
    },
    {
        title: "Seafood",
        items: [
            { name: "Cold Water South African Lobster Tails", price: "MKT", description: "Broiled, drawn butter, lemon." },
            { name: "Broiled Verlasso Salmon", price: "$44", description: "Caper dill beurre blanc." },
            { name: "Seared Jumbo Scallops", price: "$49", description: "Garlic butter, lemon." }
        ]
    },
    {
        title: "Sides",
        note: "Perfect for sharing.",
        items: [
            { name: "Creamed Spinach", price: "$14" },
            { name: "Sautéed Mushrooms", price: "$14" },
            { name: "Macaroni & Cheese", price: "$15" }
        ]
    }
];
