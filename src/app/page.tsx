import Text from "@/components/ui/text";

export default function Home() {
  return (
    <div className="flex flex-col p-10">
      <Text variant={"title"}>Clima</Text>
      <Text variant={"muted"}>
        Consulta el clima actual y el historial de días anteriores
      </Text>
    </div>
  );
}
