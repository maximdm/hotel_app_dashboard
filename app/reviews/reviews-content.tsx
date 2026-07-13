"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Star,
  ThumbsUp,
  MessageSquare,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  ExternalLink,
} from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Sarah Mitchell",
    initials: "SM",
    rating: 5,
    date: "2026-07-10",
    source: "TripAdvisor",
    title: "Absolutely stunning experience!",
    body: "The rooms were immaculate and the staff went above and beyond. The spa was world-class and the restaurant had an incredible menu. Will definitely be back next summer.",
    responded: true,
    helpful: 24,
  },
  {
    id: 2,
    name: "James Chen",
    initials: "JC",
    rating: 4,
    date: "2026-07-09",
    source: "Google",
    title: "Great hotel, minor issues",
    body: "Beautiful property and excellent location. The only issue was a slight delay during check-in. Otherwise, the room was perfect and the pool area was fantastic.",
    responded: true,
    helpful: 18,
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    initials: "MR",
    rating: 5,
    date: "2026-07-08",
    source: "Booking.com",
    title: "Perfect honeymoon destination",
    body: "We chose Hotel Stop for our honeymoon and it exceeded all expectations. The sunset dinner on the terrace was magical. Thank you for making our trip so special!",
    responded: false,
    helpful: 31,
  },
  {
    id: 4,
    name: "David Park",
    initials: "DP",
    rating: 3,
    date: "2026-07-07",
    source: "TripAdvisor",
    title: "Good but room for improvement",
    body: "The hotel is lovely but the Wi-Fi was inconsistent during our stay. The breakfast buffet could use more variety. Staff were friendly and accommodating though.",
    responded: true,
    helpful: 12,
  },
  {
    id: 5,
    name: "Emily Thompson",
    initials: "ET",
    rating: 5,
    date: "2026-07-06",
    source: "Google",
    title: "Best hotel we've ever stayed at",
    body: "From the moment we arrived, everything was perfect. The concierge recommended amazing local restaurants and the rooftop bar had the best cocktails we've ever had.",
    responded: true,
    helpful: 42,
  },
  {
    id: 6,
    name: "Robert Williams",
    initials: "RW",
    rating: 2,
    date: "2026-07-05",
    source: "Booking.com",
    title: "Disappointing stay",
    body: "The room wasn't ready at check-in despite arriving after 3pm. The air conditioning was noisy and the minibar wasn't stocked. Front desk was slow to respond to our complaints.",
    responded: false,
    helpful: 8,
  },
  {
    id: 7,
    name: "Lisa Anderson",
    initials: "LA",
    rating: 4,
    date: "2026-07-04",
    source: "TripAdvisor",
    title: "Wonderful family vacation",
    body: "Kids loved the pool and the kids club. The family suite was spacious and comfortable. Only wish the kids menu had more healthy options. Would recommend for families.",
    responded: true,
    helpful: 15,
  },
  {
    id: 8,
    name: "Michael Brown",
    initials: "MB",
    rating: 5,
    date: "2026-07-03",
    source: "Google",
    title: "Business travel perfection",
    body: "The business center and meeting rooms are top-notch. Fast Wi-Fi, excellent coffee, and the staff handled our corporate event flawlessly. Highly recommended for business travelers.",
    responded: true,
    helpful: 27,
  },
];

const ratingDistribution = [
  { stars: 5, count: 156, percentage: 62 },
  { stars: 4, count: 64, percentage: 25 },
  { stars: 3, count: 20, percentage: 8 },
  { stars: 2, count: 8, percentage: 3 },
  { stars: 1, count: 5, percentage: 2 },
];

function getRatingColor(rating: number) {
  if (rating >= 4) return "text-emerald-600 dark:text-emerald-400";
  if (rating === 3) return "text-amber-600 dark:text-amber-400";
  return "text-rose-600 dark:text-rose-400";
}

function getRatingBadge(rating: number) {
  if (rating >= 4) return "default";
  if (rating === 3) return "secondary";
  return "destructive";
}

function getSourceColor(source: string) {
  switch (source) {
    case "TripAdvisor":
      return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200";
    case "Google":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
    case "Booking.com":
      return "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
  }
}

export function ReviewsContent() {
  const avgRating = (253 * 5 + 100 * 4 + 30 * 3 + 15 * 2 + 8 * 1) / 406;
  const totalReviews = 253;
  const responseRate = 89;

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Guest Reviews</h1>
        <p className="text-muted-foreground">
          Monitor feedback and respond to guest reviews across all platforms.
        </p>
      </div>

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{avgRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-emerald-600 dark:text-emerald-400">+0.2</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalReviews}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-emerald-600 dark:text-emerald-400">+18</span> this month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">5-Star Reviews</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">62% of total reviews</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{responseRate}%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-amber-600 dark:text-amber-400">3</span> pending responses
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        {/* Rating Distribution */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Rating Distribution</CardTitle>
            <CardDescription>Breakdown of all guest ratings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {ratingDistribution.map((item) => (
              <div key={item.stars} className="flex items-center gap-3">
                <span className="text-sm font-medium w-6 text-right">{item.stars}</span>
                <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-amber-500 transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-12 text-right">{item.count}</span>
                <span className="text-xs text-muted-foreground w-8 text-right">{item.percentage}%</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Reviews */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Reviews</CardTitle>
              <CardDescription>Latest guest feedback from all platforms</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
              View All
            </Button>
          </CardHeader>
          <CardContent className="space-y-0">
            {reviews.map((review, index) => (
              <div key={review.id}>
                {index > 0 && <Separator className="my-0" />}
                <div className="flex gap-4 py-4">
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarFallback className="text-xs">{review.initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{review.name}</span>
                      <span className={`text-xs ${getSourceColor(review.source)} px-1.5 py-0.5 rounded`}>
                        {review.source}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < review.rating
                                ? "text-amber-500 fill-amber-500"
                                : "text-muted-foreground/30"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <p className="text-sm font-medium mb-1">{review.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{review.body}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <Button variant="ghost" size="sm" className="h-7 text-xs">
                        <ThumbsUp className="mr-1 h-3 w-3" />
                        {review.helpful}
                      </Button>
                      {!review.responded ? (
                        <Badge variant="destructive" className="text-xs">
                          <Clock className="mr-1 h-3 w-3" />
                          Awaiting Response
                        </Badge>
                      ) : (
                        <Badge variant="default" className="text-xs">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Responded
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Action Required
          </CardTitle>
          <CardDescription>Reviews that need your immediate attention</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-rose-100 dark:bg-rose-900">
                <span className="text-sm font-bold text-rose-600 dark:text-rose-400">2★</span>
              </div>
              <div>
                <p className="text-sm font-medium">Robert Williams — "Disappointing stay"</p>
                <p className="text-xs text-muted-foreground">Booking.com · Unresponded · 6 days ago</p>
              </div>
            </div>
            <Button size="sm">Reply</Button>
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-amber-100 dark:bg-amber-900">
                <span className="text-sm font-bold text-amber-600 dark:text-amber-400">3★</span>
              </div>
              <div>
                <p className="text-sm font-medium">David Park — "Good but room for improvement"</p>
                <p className="text-xs text-muted-foreground">TripAdvisor · Responded · 4 days ago</p>
              </div>
            </div>
            <Button size="sm">Reply</Button>
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-rose-100 dark:bg-rose-900">
                <span className="text-sm font-bold text-rose-600 dark:text-rose-400">1★</span>
              </div>
              <div>
                <p className="text-sm font-medium">Anonymous Guest — "Terrible experience with noise"</p>
                <p className="text-xs text-muted-foreground">Google · Unresponded · 2 days ago</p>
              </div>
            </div>
            <Button size="sm">Reply</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
