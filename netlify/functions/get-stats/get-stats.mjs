export default async (req, context) => {
  let buttondownKey = process.env.BUTTONDOWNKEY;
  let neatStatsKey = process.env.NEATSTATS_KEY;

  let [buttondownRequest, neatStatsRequest] = await Promise.all([
    fetch('https://api.buttondown.email/v1/subscribers?type=regular', {
      headers: {
        Authorization: `Token ${buttondownKey}`,
      },
    }),
    fetch('https://neatstats.net/api/v1/sites/www.raymondcamden.com/pages?range=7d', {
      headers: {
        Authorization: `Bearer ${neatStatsKey}`,
      },
    }),
  ]);

  if (!buttondownRequest.ok || !neatStatsRequest.ok) {
    return Response.json({ error: 'Unable to load stats.' }, { status: 502 });
  }

  let [buttondownData, neatStatsData] = await Promise.all([
    buttondownRequest.json(),
    neatStatsRequest.json(),
  ]);

  let topPages = Object.entries(neatStatsData.data)
    .map(([path, count]) => ({ path, title: path, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return Response.json({
    buttondownCount: buttondownData.count,
    topPages,
  });
};

export const config = {
  path: "/api/get-stats"
}