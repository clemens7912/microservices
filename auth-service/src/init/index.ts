import { connectKafka } from "../events/kafka"

export default async () => {
    await new Promise(resolve => setTimeout(resolve, 10000));
    await connectKafka();
}