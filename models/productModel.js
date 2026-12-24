export const getProduct = {
    _id: "6683da887f779795ecfa98fd",
    name: "Kid Tapered Slim Fit Trouser",
    description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
    gender: "BOY",
    brand: "Zyro",
    category: { slug: "fashion", name: "Fashion" },
    subCategory: { slug: "jeans", name: "Jeans" },
    totalStock: 40,
    ratings: { average: 0, count: 0 },
    bestSeller: false,
    createdAt: "2026-02-08T04:21:50.830Z",

}

export const variety = {
    _id: "6683da887f779795ecfa98fd",
    productId: "6683da887f779795ecfa98fd",
    images: ["https://dress-1.jpg", "https://dress-2.jpg", "https://dress-3.jpg"],
    color: "#BCD4E6",
    colorName: "Aqua Grey",
    size: [
        {
            size: "S",
            unit: 20,
            price: 369,
        },
        {
            size: "M",
            unit: 20,
            price: 399
        }
    ],
    createdAt: "2026-02-08T04:21:50.830Z",
}

export const review = {
    _id: "6683da887f779795ecfa98fd",
    productId: "6683da887f779795ecfa98fd",
    reviews: [
        {
            rating: 3.9,
            comment: "Great product!",
            createdAt: "2026-02-08T04:21:50.830Z",
        },
        {
            rating: 4.2,
            comment: "Good quality and fit.",
            createdAt: "2026-02-08T04:21:50.830Z",
        }

    ]
}


export const dummyAddress = [
    {
        _id: "6985ab44a309ee0204588085",
        userId: "69819801a872c913f84d13f4",
        type: "Home",
        street: "124 Main Street , Volley Market",
        city: "Balasore",
        state: "Odisha",
        country: "India",
        pinCode: "100001",
        number: "7749876778",
        name: "John Doe",
        isDefault: false,
        createdAt: "2026-02-06T08:50:12.856Z",
    },
    {
        _id: "6985ab44a309ee0204588086",
        userId: "69819801a872c913f84d13f4",
        type: "Office",
        street: "Z Block, Millin Street",
        city: "Balasore",
        state: "Odisha",
        pinCode: "100001",
        country: "India",
        isDefault: false,
        createdAt: "2026-02-06T08:50:12.856Z",
    },
];



export const order = {
    shippingAddress: {
        street: "124 Main Street , Volley Market",
        city: "Balasore",
        state: "Odisha",
        pinCode: "100001",
        country: "India",
    },
    _id: "69895582ef9d0c746ef82849",
    userId: "69819801a872c913f84d13f4",
    items: [
        {
            productId: "6683da887f779795ecfa98fd",
            veraityId: "6683da887f779795ecfa98fd",
            quantity: 2,
            size: "S",
            orderStatus: "cancelled",
        },
        {
            productId: "6683da887f779795ecfa98fd",
            veraityId: "6683da887f779795ecfa98fd",
            quantity: 2,
            size: "S",
            orderStatus: "shipping",
        }
    ],
    paymentMethod: "cod",
    paymentStatus: "pending",
    subtotal: 399,
    shippingCost: 10,
    tax: 0,
    discount: 0,
    totalAmount: 409,
    notes: "Placed via App",
    createdAt: "2026-02-09T03:33:22.261Z",
    orderNumber: "ORD-1770608002261",
    paymentIntentId: "pi_3SylEFFwJO8iCzjO1DHedE7e",
    returnPeriodDay: 2

}


export const cart = {
    _id: "69895582ef9d0c746ef8284a",
    userId: "69895582ef9d0c746ef8285a",
    productId: "6683da887f779795ecfa98fd",
    veraityId: "6683da887f779795ecfa98fd",
    quantity: 2,
    size: "S"
}


export const promocode = {
    _id: "69895582ef9d0c746ef1114a",
    code: "WELCOME100",
    title: "Welocome Offer",
    discount: 100,
    minOrderValue: 500,
    usageLimit: 100,
    usedCount: 55,
    startDate: "2026-02-09T03:33:22.261Z",
    endDate: "2026-03-09T03:33:22.261Z",
    isActive: true
}