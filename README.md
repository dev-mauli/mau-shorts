# mau-shorts

Working storage for the daily faceless Shorts of three channels: Curious Mau, Dev Mauli and Myth Mau.
Everything lives on the `videos` branch.

- `videos/<channel>/YYYY-MM-DD-<slug>.mp4` and `-cover.jpg`: each finished Short. Zapier fetches the MP4 from its
  public raw link to publish it on YouTube and Facebook.
- `channels/<channel>/log.md`: the channel's run log (one line per published Short). The Google Sheet
  "YouTube Shorts Topic Planner" is the main history; this log is the backup.
- `channels/<channel>/kit/`: the channel's reusable drawing kit, grown by each run.
- `channels/dev-mauli/reference/`: look references for Dev Mauli.
