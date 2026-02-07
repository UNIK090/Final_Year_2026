# Pop-up Video Player Implementation Plan

## Information Gathered

### Current Video Implementation
- **Home.js**: Contains `/hospital.mp4` video that plays inline in the page
- **Resources.js**: Shows YouTube video thumbnails but opens them in external tabs
- **UI Components**: Uses shadcn/ui components including Dialog for modals

### Requirements
- Videos should play within the website as pop-up modal players
- Better user experience for video consumption
- Support for both local videos and YouTube embeds

## Plan

### 1. Create Reusable VideoPlayer Component
- **Location**: `frontend/src/components/VideoPlayer.js`
- **Features**:
  - Modal/Dialog overlay for video playback
  - Support for local MP4 files and YouTube embeds
  - Custom controls (play/pause, volume, fullscreen, close)
  - Responsive design for mobile and desktop
  - Auto-play when opened

### 2. Update Home.js
- Replace inline video with thumbnail + play button
- Integrate VideoPlayer component for `/hospital.mp4`
- Better visual presentation

### 3. Update Resources.js
- Replace external YouTube links with embedded video player
- Keep video cards but make them open in modal instead of new tab
- Maintain all existing functionality (thumbnails, titles, descriptions)

### 4. Add VideoPlayer Component to UI Library
- **Location**: `frontend/src/components/ui/video-player.jsx`
- Ensure consistency with existing UI components

## Files to be Edited

### New Files
1. `frontend/src/components/VideoPlayer.js` - Main video player component
2. `frontend/src/components/ui/video-player.jsx` - UI component version

### Modified Files
1. `frontend/src/pages/Home.js` - Replace inline video with modal player
2. `frontend/src/pages/Resources.js` - Replace external YouTube links with modal player

## Technical Implementation

### VideoPlayer Component Features
- Modal overlay with backdrop blur
- Support for multiple video sources (MP4, YouTube, Vimeo)
- Custom video controls
- Keyboard shortcuts (Escape to close, Space to play/pause)
- Auto-pause when modal closes
- Loading states and error handling

### Dependencies
- Use existing shadcn/ui Dialog component
- React hooks for state management
- No additional packages needed (use native HTML5 video and YouTube embed)

## Follow-up Steps

1. **Create VideoPlayer component** with modal functionality
2. **Update Home.js** to use the new component
3. **Update Resources.js** to replace external links
4. **Test functionality** across different devices
5. **Ensure responsive design** works properly

## Expected Outcome

Users will be able to:
- Click video thumbnails to open videos in pop-up modals
- Watch videos without leaving the website
- Have better video consumption experience
- Use keyboard shortcuts for better accessibility
