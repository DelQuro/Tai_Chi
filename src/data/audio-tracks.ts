import type { AudioTrack } from '@/types';

// DEMO CONTENT - Replace with licensed audio content before publishing
// Audio tracks provide ambient soundscapes for meditation during practice
// All URLs should be replaced with properly licensed audio files

export const audioTracks: AudioTrack[] = [
  {
    id: 'silence',
    name: 'Silence',
    type: 'silence',
    durationSeconds: 0,
    audioUrl: '',
    isLoopable: true,
  },
  {
    id: 'flowing-water',
    name: 'Flowing Stream',
    type: 'flowing-water',
    durationSeconds: 300,
    // Placeholder URL - replace with actual licensed audio
    audioUrl: 'https://freesound.org/data/previews/531/531947_4921277-lq.mp3',
    isLoopable: true,
  },
  {
    id: 'forest',
    name: 'Forest Ambience',
    type: 'forest',
    durationSeconds: 300,
    // Placeholder URL - replace with actual licensed audio
    audioUrl: 'https://freesound.org/data/previews/531/531516_4921277-lq.mp3',
    isLoopable: true,
  },
  {
    id: 'tibetan-bowls',
    name: 'Tibetan Singing Bowls',
    type: 'tibetan-bowls',
    durationSeconds: 300,
    // Placeholder URL - replace with actual licensed audio
    audioUrl: 'https://freesound.org/data/previews/411/411089_5121236-lq.mp3',
    isLoopable: true,
  },
  {
    id: 'wind',
    name: 'Gentle Wind',
    type: 'wind',
    durationSeconds: 300,
    // Placeholder URL - replace with actual licensed audio
    audioUrl: 'https://freesound.org/data/previews/531/531489_4921277-lq.mp3',
    isLoopable: true,
  },
];

// Helper functions
export function getAudioTrackById(id: string): AudioTrack | undefined {
  return audioTracks.find((track) => track.id === id);
}

export function getAudioTracksByType(type: AudioTrack['type']): AudioTrack[] {
  return audioTracks.filter((track) => track.type === type);
}

export function getLoopableAudioTracks(): AudioTrack[] {
  return audioTracks.filter((track) => track.isLoopable);
}

export function getAudioTrackDisplayName(trackId: string): string {
  const track = getAudioTrackById(trackId);
  return track?.name || 'Unknown';
}

// Icons for each audio type
export const audioTrackIcons: Record<AudioTrack['type'], string> = {
  silence: 'VolumeX',
  'flowing-water': 'Droplets',
  forest: 'TreePine',
  'tibetan-bowls': 'Bell',
  wind: 'Wind',
};

export default audioTracks;
