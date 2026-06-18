import { error } from "@sveltejs/kit";
import initMsGraphClient from "./initMsGraphClient";

export async function scheduleMsEvent(data: {
  officeId?: string;
  eventTitle: string;
  eventBody: string;
  attendeeEmails: string[];
  starting: string;
  ending: string
}) {
  const client = await initMsGraphClient()
  const eventData = {
    subject: data.eventTitle,
    body: {
      contentType: 'HTML',
      content: data.eventBody,
    }, start: {
      dateTime: data.starting,
      timeZone: "Pacific Standard Time"
    }, end: {
      dateTime: data.ending,
      timeZone: "Pacific Standard Time"
    },
    attendees: data.attendeeEmails.map((email) => ({
      emailAddress: {
        address: email,
      },
      type: "required"
    }))
  }
  if (!client) return error(500)
  try {
    if (data.officeId) {
      return await client.api(`/me/calendar/events/${data.officeId}`).patch(eventData)
    } else {
      return await client.api("/me/calendar/events").post(eventData)
    }
  } catch (e) {
    error(422)
  }
}
