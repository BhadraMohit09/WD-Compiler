import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  html: string;
  css: string;
  js: string;
  tags?: string[];
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, default: 'Untitled Project' },
    html: { type: String, default: '' },
    css: { type: String, default: '' },
    js: { type: String, default: '' },
    tags: [{ type: String }],
    isPublic: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
