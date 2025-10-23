import { Schema, model, models } from 'mongoose';

const ListSchema = new Schema({
  title: { type: String, required: true },
  board: { type: Schema.Types.ObjectId, ref: 'Board' },
  cards: [{ type: Schema.Types.ObjectId, ref: 'Card' }],
});

const List = models.List || model('List', ListSchema);
export default List;