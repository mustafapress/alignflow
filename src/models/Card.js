import { Schema, model, models } from 'mongoose';

const CardSchema = new Schema({
  content: { type: String, required: true },
  list: { type: Schema.Types.ObjectId, ref: 'List' },
});

const Card = models.Card || model('Card', CardSchema);
export default Card;