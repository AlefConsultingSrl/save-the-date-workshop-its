import { buildICS } from "@/lib/calendar";
import { eventConfig } from "@/lib/config";

export function GET() {
  return new Response(buildICS(eventConfig), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition":
        'inline; filename="workshop-its-21-gennaio-2027.ics"',
      "Cache-Control": "no-store",
    },
  });
}
