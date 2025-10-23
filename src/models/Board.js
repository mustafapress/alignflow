import { Schema, model, models } from 'mongoose';

const BoardSchema = new Schema({
  title: { type: String, required: true },
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  lists: [{ type: Schema.Types.ObjectId, ref: 'List' }],
});

const Board = models.Board || model('Board', BoardSchema);
export default Board;