function Demovideo({ close, link }) {

    const getEmbedLink = (url) => {
        let videoId = "";

        if (url.includes("youtu.be")) {
            videoId = url.split("youtu.be/")[1];
        } else if (url.includes("v=")) {
            videoId = url.split("v=")[1];
        } else if (url.includes("embed/")) {
            videoId = url.split("embed/")[1];
        }

        videoId = videoId.split("?")[0];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    };

    const youtubeLink = getEmbedLink(link);

    return (
        <div className="video-overlay">
            <div className="video-modal">

                <button className="close-btn" onClick={close}>
                    ✖
                </button>

                <iframe
                    title="YouTube Demo Video"
                    width="100%"
                    height="450"
                    src={youtubeLink}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                ></iframe>


            </div>
        </div>
    );
}

export default Demovideo;
