import { Schema, model } from "mongoose";

const eventSchema = new Schema(
    {
        session_uuid: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        utm_source: {
            type: String,
            required: true,
            enum: ["google", "koah", "facebook"],
        },
        purchased: {
            type: Boolean,
            required: true,
            default: false,
        },
    },
    { timestamps: true },
)

export const Event = model("Event", eventSchema);