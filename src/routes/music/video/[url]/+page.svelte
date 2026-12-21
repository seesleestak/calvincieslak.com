<script>
  import VideoCard from "../../../../lib/VideoCard.svelte";

  let { data } = $props();
</script>

<svelte:head>
  <title>{data.video.title} — Calvin Cieslak</title>
</svelte:head>

<div class="container py-3">
  <VideoCard video={data.video} />
</div>
