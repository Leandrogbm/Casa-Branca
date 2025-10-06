import { MetricCard } from "@/components/MetricCard";
import { OrdersTable } from "@/components/OrdersTable";
import { AlertCard } from "@/components/AlertCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Package, DollarSign, TrendingUp, Cake } from "lucide-react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// Mock data - será substituído pela integração com n8n
const salesData = [
  { dia: "Seg", vendas: 45 },
  { dia: "Ter", vendas: 52 },
  { dia: "Qua", vendas: 38 },
  { dia: "Qui", vendas: 65 },
  { dia: "Sex", vendas: 78 },
  { dia: "Sáb", vendas: 95 },
  { dia: "Dom", vendas: 88 },
];

const cakeTypesData = [
  { nome: "Chocolate", valor: 35, cor: "#8B4513" },
  { nome: "Morango", valor: 28, cor: "#FF6B9D" },
  { nome: "Limão", valor: 18, cor: "#FFD700" },
  { nome: "Baunilha", valor: 12, cor: "#FFF8DC" },
  { nome: "Outros", valor: 7, cor: "#DDA0DD" },
];

const ordersData = [
  { id: "#2041", cliente: "Maria Silva", produto: "Bolo de Chocolate 2kg", valor: 85.00, data: "15/01", status: "em_producao" as const },
  { id: "#2042", cliente: "João Santos", produto: "Bolo de Morango 1.5kg", valor: 72.00, data: "15/01", status: "pronto" as const },
  { id: "#2043", cliente: "Ana Costa", produto: "Bolo de Limão 1kg", valor: 55.00, data: "14/01", status: "atrasado" as const },
  { id: "#2044", cliente: "Pedro Lima", produto: "Bolo Red Velvet 2kg", valor: 95.00, data: "15/01", status: "em_producao" as const },
  { id: "#2045", cliente: "Carla Mendes", produto: "Bolo de Cenoura 1.5kg", valor: 60.00, data: "14/01", status: "entregue" as const },
];

const alertsData = [
  { pedido: "#2043", cliente: "Ana Costa", prazo: "Entrega atrasada", tipo: "critico" as const },
  { pedido: "#2046", cliente: "Roberto Alves", prazo: "Entrega em 2 horas", tipo: "atencao" as const },
  { pedido: "#2047", cliente: "Juliana Rocha", prazo: "Entrega amanhã cedo", tipo: "atencao" as const },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-primary text-primary-foreground shadow-medium sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Cake className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Casa de Bolos</h1>
          </div>
          <p className="mt-2 text-sm opacity-90">Dashboard de Gestão e Produção</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Métricas Principais */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Vendas do Mês"
            value="R$ 12.450"
            icon={DollarSign}
            trend={{ value: 12.5, isPositive: true }}
          />
          <MetricCard
            title="Pedidos em Aberto"
            value={23}
            icon={ShoppingCart}
            trend={{ value: 8.2, isPositive: false }}
          />
          <MetricCard
            title="Bolos Produzidos"
            value={156}
            icon={Package}
            trend={{ value: 15.3, isPositive: true }}
          />
          <MetricCard
            title="Taxa de Crescimento"
            value="18.7%"
            icon={TrendingUp}
            trend={{ value: 3.4, isPositive: true }}
          />
        </section>

        {/* Gráficos */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Gráfico de Vendas */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Vendas da Semana
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="dia" stroke="hsl(var(--foreground))" />
                  <YAxis stroke="hsl(var(--foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="vendas"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={{ fill: "hsl(var(--primary))", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gráfico de Tipos de Bolo */}
          <Card className="shadow-medium"> 
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Cake className="w-5 h-5 text-primary" />
                Bolos Mais Vendidos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={cakeTypesData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ nome, valor }) => `${nome} ${valor}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="valor"
                  >
                    {cakeTypesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.cor} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </section>

        {/* Alertas e Pedidos */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Alertas Críticos */}
          <div className="lg:col-span-1">
            <Card className="shadow-medium h-full">
              <CardHeader>
                <CardTitle className="text-xl text-destructive">⚠️ Alertas Críticos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {alertsData.map((alert, index) => (
                  <AlertCard key={index} {...alert} />
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Tabela de Pedidos */}
          <div className="lg:col-span-2">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                  Pedidos Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <OrdersTable orders={ordersData} />
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Informação sobre Integração */}
        <section>
          <Card className="shadow-soft bg-secondary/50 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Integração com n8n</h3>
                  <p className="text-muted-foreground text-sm">
                    Este dashboard está preparado para receber dados em tempo real através de webhooks do n8n.
                    Configure seus fluxos de automação para enviar atualizações de pedidos, vendas e produção.
                  </p>
                  <div className="mt-4 p-3 bg-background rounded-lg border border-border">
                    <p className="text-xs font-mono text-muted-foreground">
                      POST https://seu-dominio.com/api/webhook/pedidos
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default Index;
