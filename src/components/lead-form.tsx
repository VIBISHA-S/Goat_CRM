"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { createClient } from "@/utils/supabase/client"
import { LeadFormValues, leadFormSchema } from "@/lib/schemas"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export function LeadForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const form = useForm<LeadFormValues>({
        resolver: zodResolver(leadFormSchema),
        defaultValues: {
            first_name: "",
            last_name: "",
            mobile_number: "",
            email: "",
            business_name: "",
            niche: "",
            website_url: "",
            instagram_url: "",
            linkedin_url: "",
            youtube_url: "",
            years_in_business: "",
            monthly_revenue: "",
            biggest_challenge: "",
            primary_goal: "",
        }
    })

    async function onSubmit(data: LeadFormValues) {
        setIsSubmitting(true)
        const supabase = createClient()

        try {
            const { error } = await supabase.from('cohort_leads').insert([
                {
                    first_name: data.first_name,
                    last_name: data.last_name,
                    mobile_number: data.mobile_number,
                    email: data.email,
                    business_name: data.business_name,
                    niche: data.niche,
                    website_url: data.website_url || null,
                    instagram_url: data.instagram_url || null,
                    linkedin_url: data.linkedin_url || null,
                    youtube_url: data.youtube_url || null,
                    years_in_business: data.years_in_business,
                    monthly_revenue: data.monthly_revenue,
                    biggest_challenge: data.biggest_challenge,
                    primary_goal: data.primary_goal,
                }
            ])

            if (error) throw error

            setIsSuccess(true)
            toast.success("Application received successfully!")
        } catch (error) {
            console.error(error)
            toast.error("Failed to submit application. Please try again.")
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isSuccess) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 px-6 max-w-2xl mx-auto space-y-6"
            >
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-4xl font-bold tracking-tight text-white">Application Received</h2>
                <p className="text-xl text-zinc-400">
                    Thank you for enrolling with Goat Mastermind. You will reach great heights!
                </p>
            </motion.div>
        )
    }

    return (
        <Card className="border-none bg-transparent shadow-none">
            <CardHeader>
                <CardTitle className="text-2xl text-center">Apply for the Cohort</CardTitle>
                <CardDescription className="text-center">
                    Limited spots available. Please fill out details honestly.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                    {/* Section 1: Contact Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-primary border-b border-zinc-800 pb-2">1. Contact Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="first_name">First Name</Label>
                                <Input id="first_name" disabled={isSubmitting} {...form.register("first_name")} />
                                {form.formState.errors.first_name && (
                                    <p className="text-xs text-red-500">{form.formState.errors.first_name.message}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="last_name">Last Name</Label>
                                <Input id="last_name" disabled={isSubmitting} {...form.register("last_name")} />
                                {form.formState.errors.last_name && (
                                    <p className="text-xs text-red-500">{form.formState.errors.last_name.message}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" disabled={isSubmitting} {...form.register("email")} />
                                {form.formState.errors.email && (
                                    <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="mobile_number">Mobile Number</Label>
                                <Input id="mobile_number" placeholder="+1 ..." disabled={isSubmitting} {...form.register("mobile_number")} />
                                {form.formState.errors.mobile_number && (
                                    <p className="text-xs text-red-500">{form.formState.errors.mobile_number.message}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Business Profile */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-primary border-b border-zinc-800 pb-2">2. Business Profile</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="business_name">Business Name</Label>
                                <Input id="business_name" disabled={isSubmitting} {...form.register("business_name")} />
                                {form.formState.errors.business_name && (
                                    <p className="text-xs text-red-500">{form.formState.errors.business_name.message}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="niche">Niche / Industry</Label>
                                <Input id="niche" placeholder="e.g. Real Estate, Fitness..." disabled={isSubmitting} {...form.register("niche")} />
                                {form.formState.errors.niche && (
                                    <p className="text-xs text-red-500">{form.formState.errors.niche.message}</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="website_url">Website URL (Optional)</Label>
                            <Input id="website_url" placeholder="https://..." disabled={isSubmitting} {...form.register("website_url")} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="instagram_url">Instagram (Optional)</Label>
                                <Input id="instagram_url" placeholder="https://..." disabled={isSubmitting} {...form.register("instagram_url")} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="linkedin_url">LinkedIn (Optional)</Label>
                                <Input id="linkedin_url" placeholder="https://..." disabled={isSubmitting} {...form.register("linkedin_url")} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="youtube_url">YouTube (Optional)</Label>
                                <Input id="youtube_url" placeholder="https://..." disabled={isSubmitting} {...form.register("youtube_url")} />
                            </div>
                        </div>
                        {(form.formState.errors.instagram_url || form.formState.errors.linkedin_url || form.formState.errors.youtube_url) && (
                            <p className="text-xs text-red-500">Please enter valid URLs starting with http:// or https://</p>
                        )}
                    </div>

                    {/* Section 3: Qualification */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-primary border-b border-zinc-800 pb-2">3. Qualification</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Years in Business</Label>
                                <Select onValueChange={(val) => form.setValue("years_in_business", val)} defaultValue={form.getValues("years_in_business")}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="<1">Less than 1 year</SelectItem>
                                        <SelectItem value="1-3">1 - 3 years</SelectItem>
                                        <SelectItem value="3-5">3 - 5 years</SelectItem>
                                        <SelectItem value="5+">5+ years</SelectItem>
                                    </SelectContent>
                                </Select>
                                {form.formState.errors.years_in_business && (
                                    <p className="text-xs text-red-500">{form.formState.errors.years_in_business.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label>Monthly Revenue</Label>
                                <Select onValueChange={(val) => form.setValue("monthly_revenue", val)} defaultValue={form.getValues("monthly_revenue")}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select Range..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="<5k">Less than $5k</SelectItem>
                                        <SelectItem value="5k-10k">$5k - $10k</SelectItem>
                                        <SelectItem value="10k-50k">$10k - $50k</SelectItem>
                                        <SelectItem value="50k+">$50k+</SelectItem>
                                    </SelectContent>
                                </Select>
                                {form.formState.errors.monthly_revenue && (
                                    <p className="text-xs text-red-500">{form.formState.errors.monthly_revenue.message}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Goals */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-primary border-b border-zinc-800 pb-2">4. Goals & Pain Points</h3>

                        <div className="space-y-2">
                            <Label htmlFor="biggest_challenge">What is your biggest challenge with content right now?</Label>
                            <Textarea
                                id="biggest_challenge"
                                placeholder="e.g. Consistency, Editing quality, Strategy..."
                                disabled={isSubmitting}
                                {...form.register("biggest_challenge")}
                                className="min-h-[100px]"
                            />
                            {form.formState.errors.biggest_challenge && (
                                <p className="text-xs text-red-500">{form.formState.errors.biggest_challenge.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label>Primary Goal for this Cohort</Label>
                            <Select onValueChange={(val) => form.setValue("primary_goal", val)} defaultValue={form.getValues("primary_goal")}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select Goal..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Brand Awareness">Brand Awareness</SelectItem>
                                    <SelectItem value="Lead Generation">Lead Generation</SelectItem>
                                    <SelectItem value="Authority Building">Authority Building</SelectItem>
                                    <SelectItem value="Community Growth">Community Growth</SelectItem>
                                </SelectContent>
                            </Select>
                            {form.formState.errors.primary_goal && (
                                <p className="text-xs text-red-500">{form.formState.errors.primary_goal.message}</p>
                            )}
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className="w-full bg-primary text-primary-foreground font-bold text-lg hover:bg-yellow-500 transition-colors py-6"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Submitting..." : "APPLY NOW"}
                    </Button>

                </form>
            </CardContent>
        </Card>
    )
}
