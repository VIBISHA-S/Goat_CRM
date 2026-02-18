export const dynamic = 'force-dynamic'

import { createClient } from "@/utils/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

export default async function AdminPage() {
    const supabase = await createClient()

    // Fetch leads sorted by newest first
    const { data: leads, error } = await supabase
        .from('cohort_leads')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        return (
            <div className="min-h-screen p-8 bg-background text-red-500">
                Error loading leads: {error.message}
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-background p-6 md:p-12">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Admin Dashboard</h1>
                        <p className="text-zinc-400">View and manage your cohort applications.</p>
                    </div>
                    <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-mono text-sm border border-primary/20">
                        Total Leads: {leads?.length || 0}
                    </div>
                </div>

                <Card className="border-zinc-800 bg-zinc-900/50">
                    <CardHeader>
                        <CardTitle>Recent Applications</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow className="border-zinc-800 hover:bg-zinc-800/50 text-zinc-400">
                                    <TableHead>Date</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Business</TableHead>
                                    <TableHead>Revenue</TableHead>
                                    <TableHead>Mobile</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Goal</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {leads?.map((lead) => (
                                    <TableRow key={lead.id} className="border-zinc-800 hover:bg-zinc-800/50">
                                        <TableCell className="font-mono text-xs text-zinc-500">
                                            {new Date(lead.created_at).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="font-medium text-white">
                                            {lead.first_name} {lead.last_name}
                                        </TableCell>
                                        <TableCell className="text-zinc-300">
                                            <div>{lead.business_name}</div>
                                            <div className="text-xs text-zinc-500">{lead.niche}</div>
                                        </TableCell>
                                        <TableCell>
                                            <span className={`inline-block px-2 py-0.5 rounded text-xs border ${lead.monthly_revenue.includes('50k')
                                                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                                : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                                                }`}>
                                                {lead.monthly_revenue}
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-zinc-300 font-mono text-xs">
                                            {lead.mobile_number}
                                        </TableCell>
                                        <TableCell className="text-zinc-300 text-sm">
                                            {lead.email}
                                        </TableCell>
                                        <TableCell className="text-zinc-300 max-w-[200px] truncate" title={lead.primary_goal}>
                                            {lead.primary_goal}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {(!leads || leads.length === 0) && (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center py-10 text-zinc-500">
                                            No applications yet.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
