import mongoose, { Schema, Document, Model } from "mongoose";
import { AccessoryCategory, ProductAvailability } from "@/types/product";

export interface IProductVariant {
  color?: string;
  capacity?: string;
  panelType?: string;
  priceModifier?: number;
}

export interface IProduct extends Document {
  name: string;
  slug: string;
  category: AccessoryCategory;
  description: string;
  price: number;
  displayPriceLabel: string;
  imageUrl: string;
  compatibleModels: string[];
  features: string[];
  variants: IProductVariant[];
  isTrending: boolean;
  availability: ProductAvailability;
  createdAt: Date;
  updatedAt: Date;
}

const ProductVariantSchema = new Schema<IProductVariant>(
  {
    color: { type: String, trim: true },
    capacity: { type: String, trim: true },
    panelType: { type: String, trim: true },
    priceModifier: { type: Number, default: 0 },
  },
  { _id: false },
);

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      lowercase: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Protection", "Power", "Audio", "Utility", "Batteries", "Panels"],
    },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    displayPriceLabel: { type: String, required: true },
    imageUrl: { type: String, required: true },
    compatibleModels: [{ type: String, index: true }],
    features: [{ type: String }],
    variants: [ProductVariantSchema],
    isTrending: { type: Boolean, default: false, index: true },
    availability: {
      type: String,
      required: true,
      enum: ["In Stock", "Limited", "Coming Soon"],
      default: "In Stock",
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        // Cast the object to 'any' to allow manual field manipulation
        const result = { ...ret } as any;

        result.id = result._id.toString();
        delete result._id;
        delete result.__v;

        return result;
      },
    },
  },
);

ProductSchema.index({ name: "text", description: "text" });

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;
