# Mike’s motion study

This standalone C++17 example shares the timing curves, face projection, wing motion and eye cues used in the film. The browser demo runs independently of this tool.

## Inspect the animation

Run these commands from the repository root.

```sh
c++ -std=c++17 -O3 motion/agent.cpp -o agent
./agent > poses.csv
```

The CSV contains 1,800 samples at 60 fps. The first 16.2 seconds map to the original growth sequence. At 16.2 seconds the source clock switches to the Agent sequence. The close-up pose channels activate when Mike leaves the grid. Angles are in radians, eye offsets in texture pixels and the remaining gesture weights are unitless.

- **23.3 s** · Follow the outgoing request.
- **24.5 s** · Lift the head and pause while thinking.
- **25.5–28 s** · Look down and scan the answer.
- **28.8 s** · Gesture toward the quoted message.

## Render a pose with your own texture

Supply one 736 × 848 pixel, 8-bit RGBA image with a transparent background. The texture mesh is specific to a front-facing duck. For best results align the head around (380, 395), eyes at (220, 420) and (475, 458), and bill near (326, 507). Input and output use raw top-to-bottom RGBA bytes on little-endian systems. FFmpeg can handle the image conversion.

```sh
ffmpeg -i duck.png -frames:v 1 -pix_fmt rgba -f rawvideo duck.rgba
./agent duck.rgba 25.8 > pose.rgba
ffmpeg -f rawvideo -pixel_format rgba -video_size 736x848 -i pose.rgba -frames:v 1 pose.png
```

The tool projects the supplied image onto a depth mesh and outputs a single character layer. Phone compositing, personal reference assets and sound are outside this example.
