
export function ProductTag({ onSale }: { onSale: boolean }) {
    return onSale && <p className="text-rose-300 font-extrabold text-lg">Remate!</p>;
}
