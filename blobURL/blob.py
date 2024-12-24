import requests

def download_blob_url_video(blob_url):
    """Downloads a video from a blob URL.

    Args:
        blob_url (str): The blob URL of the video.

    Returns:
        None.
    """

    request = requests.get(blob_url, stream=True)
    response = request.content

    with open('video.mp4', 'wb') as f:
        f.write(response)

if __name__ == '__main__':
    blob_url = 'https://shrdsk.me/1eb016e0-43b7-49e9-aaee-ac3019dd92a0'
    download_blob_url_video(blob_url)
