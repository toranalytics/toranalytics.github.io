---
emoji: ''
title: 'Pado #2. I covered the clock on my focus timer'
date: '2026-12-18'
category: projects
tags: Pado interaction-design animation UX
description: 'The screen follows a swimmer from behind. When I covered the 4:44 left on the timer with my hand, I could not tell whether the swimmer had just set off or was nearly there. How I drew a buoy that has to stay put on the map yet stay in view while you swim.'
lang: en
translationKey: pado-focus-timer-buoy
cover: /img/pado-02/og.jpg
---

> English version of the [Korean original](/pado-focus-timer-buoy/). If they differ, the Korean article is authoritative. The screenshots show the Korean interface.

In Pado, a planner app, you pick one task and swim in the sea for the time you set. While looking at a development build, I covered the 4:44 left on the timer with my hand. The fins kept kicking and a school of fish drifted past, but I could not tell whether this person had just set off or was almost there.

![Left, the 3D diving mockup. Middle and right, the yellow buoy on the swimming screen with 4:56 and 0:26 left.](/img/pado-02/progress.png)

The left image is the diving screen I had at the time. The middle and right are screenshots I took later of the same 5-minute course, right after the start and just before arrival. Cover the clock and flip between the two, and you can see how much closer the yellow buoy has come.

## Where is the shallow sea I picked on the diving screen?

![Two screens with the task "polish the home screen draft". The left shows the name of the sea, and the right shows the depth.](/img/pado-02/start.png)

In the diving mockup, 5 minutes was the shallow sea, 10 minutes the open sea and 15 minutes the deep sea. Later I tried showing the depth as well. To make it feel like a dive, I put the camera right behind the swimmer and drew the surface and some jellyfish. The closer the camera followed, the better you could see the fins, but I had never decided what you would actually see once you reached the shallow sea.

After all that work in 3D, it looked a little too 3D. So I tried letting the tide go out to uncover the sand, and I also drew lanes in a swimming pool. For 5 minutes there were five lanes, and the water in one lane turned lighter each minute. Two lighter lanes meant 3 minutes left. But if you look up from other work for a second, should you really have to count how many lanes have turned lighter?

For the starting scene at the pool I looked to David Hockney's [A Bigger Splash](https://www.tate.org.uk/art/artworks/hockney-a-bigger-splash-t03254). When the white splash at the end of the diving board clears, you see the swimmer. For the finish, I wondered what it would be like if the place you picked before setting off stayed in front of you the whole way. Pick 5 minutes, and a path to a yellow buoy is drawn on the map.

![A mockup where the swimmer dives off the board, the splash clears, and the swimmer swims all the way to the destination.](/img/pado-02/splash.png)

## Right on the map, gone once you start swimming

On the map, the starting block and the buoy fit on one screen. Zoom in to follow the swimmer, and a buoy several minutes away ends up far above the top of the screen. I had gone to the trouble of drawing the destination, yet while swimming all you saw was sea again.

So I left the route calculation alone and changed only where and how large the buoy is drawn. When the camera follows the swimmer up close and the buoy you picked goes off the top of the screen, it is drawn small under the clock. While it is far away it is 55% of its normal size. It grows back to full size as you get closer, and from the moment its real position reaches that spot, it moves like any other object on the water.

What I cared about most was the one frame where the two positions meet. Even if the positions line up, a buoy that was drawn small a moment earlier would suddenly pop to full size. So I tested position and size together.

- On the map, passing an off-screen coordinate leaves the position and size unchanged.
- While swimming, a near buoy is larger than a far buoy drawn at the same height.
- One pixel outside the boundary, the size is above 99.9% of the original. Once inside, the coordinates and size are the original values.

## At a glance, both arms were spread wide

Once the buoy was visible, the stroke caught my eye. Pause the video and, as one arm comes out of the water, the other arm is spread out to the side too. In motion it is just a passing pose, but for someone who looks up from work for a second, that one frame may be all they see.

<video controls playsinline muted preload="none" poster="/img/pado-02/arms.png" style="display:block;width:100%;max-width:720px;margin:1.5rem auto" aria-label="The freestyle arm stroke before and after the fix"><source src="/img/pado-02/arms.mp4" type="video/mp4"></video>

[Open the arm stroke comparison video](/img/pado-02/arms.mp4) · Left is before the fix, right is after.

Now, as one arm comes out of the water, the elbow rises first and the fingertips follow. The other arm pulls water close to the body. I split one stroke cycle into small steps and checked whether both hands ever move away from the body at the same time.

<video controls playsinline muted preload="metadata" style="display:block;width:100%;max-width:320px;margin:1.5rem auto" aria-label="Development screen: choosing ‘Write a one-line title’ and swimming to the yellow buoy"><source src="/img/pado-02/swim.mp4" type="video/mp4"></video>

[Open the 5-minute course video](/img/pado-02/swim.mp4) · Recorded from a development build. Part of the middle is skipped.

What I confirmed this time is that the swimming pose still reads when the screen is paused, and that the buoy right after the start looks different from the buoy just before arrival. I do not know yet whether a first-time user picks up on that difference. Next time I show this screen to someone, I would like to ask, without mentioning the buoy first, which of the two screenshots with the clock covered came first.

## Try focusing for just 5 minutes with Pado

If there is something you have been putting off, write down only the part you can do right now, like "write a one-line title for the report", and start a 5-minute timer. The swimming screen in this post is available from version 1.7.11.

[iPhone · Download on the App Store](https://apps.apple.com/app/apple-store/id6761519194?pt=128733673&ct=github_en_20261222&mt=8)

[Android · Get it on Google Play](https://play.google.com/store/apps/details?id=com.toranalytics.pado&utm_source=github&utm_medium=blog&utm_campaign=github_en_20261222&referrer=utm_source%3Dgithub%26utm_medium%3Dblog%26utm_campaign%3Dgithub_en_20261222)
