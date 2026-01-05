export function LayerPanel({ layers, onSelect }: { layers: any[], onSelect: (id: string) => void }) {
  return (
    <div className="bg-gray-800 p-4 w-64">
      {layers.map((layer) => (
        <div key={layer.id} onClick={() => onSelect(layer.id)} className="cursor-pointer p-2 hover:bg-gray-700">
          {layer.name}
        </div>
      ))}
    </div>
  );
}