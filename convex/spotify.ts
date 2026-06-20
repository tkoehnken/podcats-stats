import { internalAction } from "./_generated/server";
import { internal } from "./_generated/api";
import {SpotifyApi} from "@spotify/web-api-ts-sdk"



export const SHOW_ID = "1MLK42q9YcHVVu8IM8cOdw";


const getApi = ()=>SpotifyApi.withClientCredentials(process.env.SPOTIFY_CLIENT_ID!,process.env.SPOTIFY_CLIENT_SECRET!)


export const syncEpisodes = internalAction({
  args: {},
  handler: async (ctx) => {
    const api = getApi();
    const episodeCount = await ctx.runQuery(internal.episodes.getEpisodeCount);

     
    const showData = await api.shows.get(SHOW_ID,"DE")
    await ctx.runMutation(internal.show.setShow, {
      spotifyId: SHOW_ID,
      name: showData.name,
      description: showData.html_description,
      images: showData.images
    });


    let offset = episodeCount;
    let total: number | undefined;

    do {
      const data = await api.shows.episodes(SHOW_ID,"DE",50,offset);
      total = data.total;

      await ctx.runMutation(internal.episodes.insertEpisodeFromSpotify, {
        episodes: data.items
          .filter((item) => item !== null)
          .map((item) => ({
            spotifyId: item.id,
            spotifyData: {
              name: item.name,
              description: item.html_description,
              releaseDate: item.release_date,
              durationMs: item.duration_ms,
              images: item.images ?? [],
            },
          })),
      });

      offset += data.items.length;
    } while (total !== undefined && offset < total);

    console.log(`Synced ${offset - episodeCount} new episodes from Spotify.`);
  },
});
