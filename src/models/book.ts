import { Schema, model, Document } from 'mongoose';

export interface IBook extends Document {
    title: string;
    description: string;
    authors: string;
    favorite: boolean;
    fileCover: string;
    fileName: string;
}

const bookSchema = new Schema<IBook>({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    authors: {
        type: String,
        required: true
    },
    favorite: {
        type: Boolean,
        default: false
    },
    fileCover: {
        type: String,
        default: ''
    },
    fileName: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

export const Book = model<IBook>('Book', bookSchema);