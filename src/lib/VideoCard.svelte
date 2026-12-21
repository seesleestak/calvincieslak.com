<script>
  import VideoPlayer from "../VideoPlayer.svelte";

  let { video, linkTitle = false } = $props();
</script>

<div class="dimension-container">
  <VideoPlayer source={video.source} poster={video.thumbnail} />
  <div class="card card-custom">
    {#if video.title || video.description || video.date || (video.cta?.url && video.cta?.text)}
      <div class="card-body">
        {#if video.title}
          <h5 class="card-title">
            {#if linkTitle}
              <a href={`/music/video/${video.url}/`}>{video.title}</a>
            {:else}
              {video.title}
            {/if}
          </h5>
        {/if}
        {#if video.description}
          <p class="card-text">{video.description}</p>
        {/if}
        {#if video.cta?.url && video.cta?.text}
          <p class="card-text">
            <a href={video.cta.url}>{video.cta.text}</a>
          </p>
        {/if}
        {#if video.date}
          <p class="card-text fst-italic post-date">{video.date}</p>
        {/if}
      </div>
    {/if}
  </div>
</div>
