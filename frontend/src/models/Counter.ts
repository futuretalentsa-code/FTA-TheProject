import { Schema, model, models } from "mongoose";

// Backs human-readable sequential references (REG-1042, PMT-2042) for
// Registration and Payment. findOneAndUpdate + $inc is atomic, so concurrent
// requests can't hand out the same number.
const counterSchema = new Schema({
  _id: { type: String, required: true },
  seq: { type: Number, required: true, default: 1000 },
});

const CounterModel = models.Counter || model("Counter", counterSchema);

export async function getNextSequence(name: string): Promise<number> {
  const doc = await CounterModel.findByIdAndUpdate(
    name,
    { $inc: { seq: 1 } },
    { new: true, upsert: true },
  ).lean<{ seq: number }>();

  return doc!.seq;
}

export default CounterModel;
