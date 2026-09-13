import Image from "next/image";
import Card from "@/components/Card"

export default function Home() {
  return (
    <>
      <div>Home</div>
      <Card title="Card 1" discription="This is the first card of dymanic component" />
      <Card title="Card 2" discription="This is the second card of dynamic component" />

    </>
  )
}
