export interface ProductCartProps{
    id: number;
    img: string;
    title: string;
    description: string;
    basePrice: number;
    discountPercent: number;
    reting: number;
    weight?: string;
    volume?: string;
}