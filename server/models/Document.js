import mongoose from 'mongoose';

const VersionSchema = new mongoose.Schema({
  content: String,
  updatedAt: Date,
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

const DocumentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, default: '' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    collaborators: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    versionHistory: [VersionSchema]
  },
  { timestamps: true }
);

export default mongoose.model('Document', DocumentSchema);
