import os
import sys
import datetime
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

class YouTubeBot:
    def __init__(self):
        self.api_key = os.getenv("YOUTUBE_API_KEY")
        self.client_id = os.getenv("CLIENT_ID")
        self.client_secret = os.getenv("CLIENT_SECRET")
        self.refresh_token = os.getenv("REFRESH_TOKEN")
        
        # Initialize YouTube Service
        try:
            self.youtube = build('youtube', 'v3', developerKey=self.api_key)
            print("✅ YouTube API Connected.")
        except Exception as e:
            print(f"❌ Connection Failed: {e}")
            sys.exit(1)

    def analyze_and_optimize(self, topic, script):
        """Generates SEO data and checks for errors"""
        print("\n🔍 Analyzing Content for Virality...")
        
        # 1. Generate SEO Data (Simulated AI Logic - Replace with OpenAI call if desired)
        timestamp = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")
        
        seo_data = {
            "title": f"🚀 Ultimate Guide to {topic} | Viral Tips 2024",
            "description": f"Learn everything about {topic} in this detailed guide.\n\n👇 Timestamps:\n0:00 Intro\n2:30 Key Strategy\n5:00 Mistakes to Avoid\n\n#YouTubeAutomation #{topic.replace(' ', '')} #Growth",
            "tags": [topic, "viral video", "growth hack", "tutorial", "how to"],
            "thumbnail_prompt": f"High contrast image of {topic}, bright colors, shocked face, bold text 'SECRET REVEALED'"
        }

        # 2. Pre-flight Checklist (Error Correction)
        errors = []
        if len(seo_data['title']) > 60:
            errors.append("⚠️ Title is too long (>60 chars). Mobile cut-off risk!")
        if not any(word in seo_data['description'].lower() for word in ['subscribe', 'like']):
            errors.append("⚠️ Missing Call-to-Action (CTA) in description.")
        
        if errors:
            print("🛑 FIXES NEEDED:")
            for err in errors:
                print(err)
        else:
            print("✅ Optimization Score: 100% (Ready to Upload)")

        return seo_data

    def upload_video(self, video_file_path, seo_data):
        """Uploads video to YouTube as Unlisted/Draft"""
        print(f"\n🚀 Uploading: {video_file_path} ...")
        
        body = {
            'snippet': {
                'title': seo_data['title'],
                'description': seo_data['description'],
                'tags': seo_data['tags'],
                'categoryId': '22' # People & Blogs
            },
            'status': {
                'privacyStatus': 'private', # Safe default: Private/Draft
                'selfDeclaredMadeForKids': False
            }
        }

        media = MediaFileUpload(video_file_path, chunksize=-1, resumable=True)

        request = self.youtube.videos().insert(
            part=",".join(body.keys()),
            body=body,
            media_body=media
        )

        response = None
        while response is None:
            status, error = request.next_chunk()
            if error:
                print(f"❌ Upload Error: {error}")
                raise Exception(error)
            elif status:
                print(f"⬆️ Uploaded: {status.progress()}")
        
        video_id = response.get('id')
        print(f"✅ SUCCESS! Video ID: {video_id}")
        print(f"🔗 Link: https://www.youtube.com/watch?v={video_id}")
        return video_id

if __name__ == "__main__":
    # Configuration
    TOPIC = "YouTube Automation" # Change this dynamically
    VIDEO_PATH = "video.mp4"     # Ensure this file exists in repo root
    
    bot = YouTubeBot()
    
    # 1. Analyze & Optimize
    seo = bot.analyze_and_optimize(TOPIC, "Script content here...")
    
    # 2. Print Recommendations
    print("\n📝 RECOMMENDED THUMBNAIL TEXT:", seo['thumbnail_prompt'])
    
    # 3. Upload (Only if file exists)
    if os.path.exists(VIDEO_PATH):
        bot.upload_video(VIDEO_PATH, seo)
    else:
        print(f"⚠️ Warning: {VIDEO_PATH} not found. Skipping upload.")
        print("💡 Tip: Add your video file to the repo root before running.")