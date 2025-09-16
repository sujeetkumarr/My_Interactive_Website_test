# How to Add Your Personal Images to the DomeGallery

## Current Setup
Your DomeGallery now displays your 3 personal photos at the beginning, followed by placeholder images from Unsplash.

## To Add More Personal Images:

### Option 1: Local Images (Recommended for downloaded project)
1. **Create folder structure:**
   ```
   /assets/images/personal/
   ├── portrait-traditional.png (your existing images)
   ├── portrait-professional.png 
   ├── portrait-casual.png
   ├── graduation-ceremony.jpg (new images you add)
   ├── conference-presentation.jpg
   ├── field-research-colombia.jpg
   ├── university-life.jpg
   └── networking-event.jpg
   ```

2. **Add images to the folder** with descriptive filenames

3. **Update the imports in `/components/About.tsx`:**
   ```tsx
   // Add new imports
   import graduationCeremony from '../assets/images/personal/graduation-ceremony.jpg';
   import conferencePresentation from '../assets/images/personal/conference-presentation.jpg';
   import fieldResearch from '../assets/images/personal/field-research-colombia.jpg';
   ```

4. **Add to the images array:**
   ```tsx
   {
     src: graduationCeremony,
     alt: 'Graduation ceremony at university'
   },
   {
     src: conferencePresentation,
     alt: 'Presenting at marketing conference'
   },
   ```

### Option 2: Online Images (Quick method)
1. Upload your images to a cloud service (Google Drive, Dropbox, etc.)
2. Get the direct image URLs
3. Replace the Unsplash URLs in the DomeGallery images array

## Image Categories to Consider:
- **Professional:** Work meetings, presentations, consulting projects
- **Academic:** Graduation, research, university life, study abroad
- **Cultural:** Traditional events, cultural celebrations, heritage moments
- **Travel:** International experiences, field work, study abroad
- **Achievement:** Awards, recognitions, milestone moments
- **Casual:** Personal moments, behind-the-scenes, authentic captures

## Technical Specifications:
- **Formats:** JPG, PNG, WebP
- **Size:** 800x800px to 1200x1200px ideal
- **File size:** Under 500KB for web optimization
- **Aspect ratio:** Square (1:1) or portrait (3:4) work best in the dome

## Current Personal Images in Gallery:
1. **Traditional Portrait** - You in ornate traditional Indian attire
2. **Professional Headshot** - Black and white professional portrait
3. **Casual Portrait** - Warm-lit casual portrait

## Next Steps:
1. Download the project to your local machine
2. Add your images to `/assets/images/personal/`
3. Update the imports and array in `About.tsx`
4. Replace all placeholder Unsplash images with your personal photos

The gallery will look much more authentic and personal with your real photos from your journey across three continents!