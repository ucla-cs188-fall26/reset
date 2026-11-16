import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("render_nidra", Path(__file__).with_name("render-nidra.py"))
renderer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(renderer)


class AudioTimingTests(unittest.TestCase):
    def test_inserts_silence_at_the_scripted_position(self):
        second = renderer.BYTES_PER_SECOND
        clip = b"\x01\x00" * renderer.RATE
        audio, timeline = renderer.assemble([{"at": 0, "text": "First"}, {"at": 10, "text": "Second"}], [clip, clip], 25)
        self.assertEqual(timeline[1]["at"], 10)
        self.assertEqual(audio[second:10 * second], b"\0" * (9 * second))
        self.assertEqual(len(audio), 25 * second)

    def test_long_speech_shifts_next_cue_without_cutting_it(self):
        clip = b"\x01\x00" * renderer.RATE * 12
        audio, timeline = renderer.assemble([{"at": 0, "text": "First"}, {"at": 5, "text": "Second"}], [clip, clip], 20)
        self.assertEqual(timeline[1]["at"], 15)
        self.assertEqual(len(audio), 37 * renderer.BYTES_PER_SECOND)
        self.assertEqual(audio[:len(clip)], clip)


if __name__ == "__main__":
    unittest.main()
