export type Product = {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
}

export const MOCK_PRODUCTS: Product[] = [
    {
        id: "baggy-jeans",
        name: "Black baggy jeans",
        price: 70,
        imageUrl: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/W20725s7.jpg?im=Resize,width=750",
    },
    {
        id: "spider-man-poster",
        name: "Spider-Man Poster",
        price: 20,
        imageUrl: "https://i.ebayimg.com/images/g/0pkAAOSwgyxWT~ZP/s-l1200.jpg",
    },
    {
        id: "ugly-christmas-sweater",
        name: "Ugly Christmas Sweater",
        price: 40,
        imageUrl: "https://www.valesora.com/cdn/shop/files/5b5a4620b4d0582f5d15b914970c28bd_ca4ba284-56b0-47d9-a473-ec1d9b07d632.jpg?v=1797014327&width=1200",
    },
];

export const CLOTHING_PRODUCTS: Product[] = [
    {
        id: "waffle-thermal",
        name: "Waffle Thermal",
        price: 50,
        imageUrl: "https://www.blueowl.us/cdn/shop/files/2025_09_Product_RRL_ThermalLongSleeveT-Shirt_742.jpg?v=1757705540&width=800",
    },
    {
        id: "stussy-graphic-tee",
        name: "Stussy Graphic Tee",
        price: 50,
        imageUrl: "https://www.stussy.com/cdn/shop/files/1905000_ASH2_1.jpg?v=1787272457",
    },
    {
        id: "zara-jacket",
        name: "Zara Jacket",
        price: 90,
        imageUrl: "https://static.zara.net/assets/public/84bb/7499/d3ca482087e3/675c7df2d24c/00562734800-e2/00562734800-e2.jpg?ts=1792048876178",
    },
];

export const ITEM_PRODUCTS: Product[] = [
    {
        id: "tennis-racket",
        name: "Tennis Racket",
        price: 70,
        imageUrl: "https://i5.walmartimages.com/seo/Wilson-Tour-Slam-Lite-Adult-Tennis-Racket-Blue-112-sq-in-10-3-ounces_a7e40673-4e04-42b7-825e-acb7b07d906b.8e46a224a883e2dced1bcb15ca14f4c2.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
    },
    {
        id: "soccer-ball",
        name: "Soccer Ball",
        price: 40,
        imageUrl: "https://www.stussy.com/cdn/shop/files/1905000_ASH2_1.jpg?v=1787272457",
    },
    {
        id: "merry-christmas-mug",
        name: "Merry Christmas Mug",
        price: 10,
        imageUrl: "https://www.cafepress.com/rest/pub/designs/100592093394/sampleImage?type=detail&extra%5Boverlay_id%5D=127002&extra%5Bside%5D=0&extra%5Bskip_merch_sample%5D=1&extra%5Bformat%5D=png&v=2&site_id=170&nt=2&thumbnail_format=webp&webp_revision=1",
    },
]