import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CategoriesPage() {
  return <><header><p className="text-sm text-muted-foreground">Meu Bolso</p><h1 className="text-2xl font-semibold tracking-tight">Categorias</h1></header><Card><CardHeader><CardTitle>Organização por categoria</CardTitle></CardHeader><CardContent><div className="flex min-h-40 items-center justify-center rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">Área inicial para organização das categorias financeiras. O gerenciamento será implementado com a integração ao banco.</div></CardContent></Card></>
}
