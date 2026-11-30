window.BENCHMARK_DATA = {
  "lastUpdate": 1796062201685,
  "repoUrl": "https://github.com/helyos-labs/helyosd",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "318faab7525b79ba41421272918706421ccc2671",
          "message": "fix: add command field to ContainerConfig, fix runtime integration test",
          "timestamp": "2026-05-23T00:07:22+02:00",
          "tree_id": "bb1d51c1d28bef77f77f760dec6349d8f7c53b7c",
          "url": "https://github.com/helyos-labs/helyosd/commit/318faab7525b79ba41421272918706421ccc2671"
        },
        "date": 1779488032087,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6904,
            "range": "± 344",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 9210,
            "range": "± 568",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 107962,
            "range": "± 9835",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3315,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4252,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 202,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 208,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 213,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 232,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 462172,
            "range": "± 24653",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 486140,
            "range": "± 68667",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4361964,
            "range": "± 407881",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "464fdb4f460e772a7926329667e3da4824eb7426",
          "message": "style: fix clippy warnings — add Default impl, allow too_many_arguments",
          "timestamp": "2026-05-24T22:36:51+02:00",
          "tree_id": "eaccdc5f91d783b96bd9358203aa3f370b062852",
          "url": "https://github.com/helyos-labs/helyosd/commit/464fdb4f460e772a7926329667e3da4824eb7426"
        },
        "date": 1779655367171,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6776,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8232,
            "range": "± 529",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 128932,
            "range": "± 9002",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3242,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4289,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 211,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 222,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 234,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 228,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 490959,
            "range": "± 43520",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 491475,
            "range": "± 65837",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4458086,
            "range": "± 414648",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "b8effdb6b56e5a64f179b8ae31b9fa9356aeab5f",
          "message": "style: fix rustfmt for edition 2024 style (import order, line wrapping)",
          "timestamp": "2026-05-24T23:22:14+02:00",
          "tree_id": "e2e2e12040bb56a0625c77d7276af12bebd0f0f7",
          "url": "https://github.com/helyos-labs/helyosd/commit/b8effdb6b56e5a64f179b8ae31b9fa9356aeab5f"
        },
        "date": 1779658070493,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6712,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8073,
            "range": "± 489",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 115129,
            "range": "± 10564",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3173,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4201,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 212,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 215,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 222,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 243,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 394243,
            "range": "± 28298",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 495538,
            "range": "± 94691",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4628435,
            "range": "± 529733",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "21f49aa07d36870c407a76023abab0c92f6c7c5b",
          "message": "ci: add Cross.toml to install protoc for aarch64-linux cross builds",
          "timestamp": "2026-05-25T01:15:42+02:00",
          "tree_id": "0f7279589f0da267fd01b2d186d8d77267996ac8",
          "url": "https://github.com/helyos-labs/helyosd/commit/21f49aa07d36870c407a76023abab0c92f6c7c5b"
        },
        "date": 1779664792413,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6558,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8096,
            "range": "± 606",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 113725,
            "range": "± 11053",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3165,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4198,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 214,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 216,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 228,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 242,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 392177,
            "range": "± 98209",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 507893,
            "range": "± 55724",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4499114,
            "range": "± 537420",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "92ef1ab4e017cb720d23e513bede9260ef3a3d4d",
          "message": "ci: fix release workflow — fail-fast false, pre-build protoc for cross",
          "timestamp": "2026-05-25T01:25:36+02:00",
          "tree_id": "b25f5d75be4ddb54359d3e96f64ccc99566974af",
          "url": "https://github.com/helyos-labs/helyosd/commit/92ef1ab4e017cb720d23e513bede9260ef3a3d4d"
        },
        "date": 1779665404320,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6945,
            "range": "± 360",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8341,
            "range": "± 499",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 107912,
            "range": "± 8858",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3331,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4277,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 211,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 215,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 228,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 228,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 506361,
            "range": "± 35956",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 486760,
            "range": "± 60601",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4451252,
            "range": "± 453111",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "1157979bfa76e3612718e37b21e3d4515695b4f8",
          "message": "fix: default data-dir to ~/.nexa/data instead of /var/lib/nexa\n\nAvoids permission errors when running without sudo.",
          "timestamp": "2026-05-25T11:53:58+02:00",
          "tree_id": "6002b14ded8e2d93566aa9142dce08ecf4efbe2a",
          "url": "https://github.com/helyos-labs/helyosd/commit/1157979bfa76e3612718e37b21e3d4515695b4f8"
        },
        "date": 1779703123068,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6608,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 7899,
            "range": "± 511",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 115720,
            "range": "± 10811",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3131,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4175,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 213,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 217,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 227,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 241,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 372098,
            "range": "± 11062",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 502171,
            "range": "± 55845",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4784703,
            "range": "± 481522",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "6e6fe9d123c065a403311ff5a08384e3eb7e2273",
          "message": "style(nexad): cargo fmt",
          "timestamp": "2026-05-25T16:24:31+02:00",
          "tree_id": "962bbb9fae57f99daddcd8d061df8cbf8c23e9f9",
          "url": "https://github.com/helyos-labs/helyosd/commit/6e6fe9d123c065a403311ff5a08384e3eb7e2273"
        },
        "date": 1779719980366,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 7035,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8478,
            "range": "± 553",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 107552,
            "range": "± 9330",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3329,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4303,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 201,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 214,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 217,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 217,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 497474,
            "range": "± 37109",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 478737,
            "range": "± 63722",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4417697,
            "range": "± 439455",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "c47981dea85e0101113b9c62708bf84d2fa80980",
          "message": "release: bump to v0.2.0 and add auto-release workflow",
          "timestamp": "2026-05-25T16:44:37+02:00",
          "tree_id": "72afeb613f41c08116c1ecc0426835f29e11b89e",
          "url": "https://github.com/helyos-labs/helyosd/commit/c47981dea85e0101113b9c62708bf84d2fa80980"
        },
        "date": 1779720769198,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 5109,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 6859,
            "range": "± 395",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 90429,
            "range": "± 7838",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2464,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3266,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 157,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 159,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 166,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 183,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 475878,
            "range": "± 1308474",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 418823,
            "range": "± 46800",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3427068,
            "range": "± 364474",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "2a79d3d6a531fbf183be651e8103bba2eeafe8df",
          "message": "ci: auto-release builds and publishes directly on version bump",
          "timestamp": "2026-05-25T16:51:27+02:00",
          "tree_id": "338969e7d89922dc3ff73d3bd91441142e261938",
          "url": "https://github.com/helyos-labs/helyosd/commit/2a79d3d6a531fbf183be651e8103bba2eeafe8df"
        },
        "date": 1779720942981,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6859,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8360,
            "range": "± 550",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 162406,
            "range": "± 10460",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3158,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4217,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 201,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 208,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 214,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 248,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 384763,
            "range": "± 12384",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 511872,
            "range": "± 53254",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4242943,
            "range": "± 489056",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "06007454ac4bdc6203710fadadc57774af45e795",
          "message": "refactor: remove nexa-proxy backend, default to traefik\n\nnexa-proxy crate has been removed in favor of established reverse\nproxies. Traefik is now the default proxy backend, with Nginx and\nCaddy as alternatives.",
          "timestamp": "2026-06-01T11:01:48+02:00",
          "tree_id": "df3e871cccca455c90caf07730e253ac8ec6a528",
          "url": "https://github.com/helyos-labs/helyosd/commit/06007454ac4bdc6203710fadadc57774af45e795"
        },
        "date": 1780304952056,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6806,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8265,
            "range": "± 541",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 106760,
            "range": "± 8821",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3332,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4324,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 209,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 213,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 220,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 230,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 458413,
            "range": "± 21982",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 481900,
            "range": "± 57667",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3781170,
            "range": "± 412088",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "d53ded438857d1c61fe25b7a2c5b2b0b1b41d6df",
          "message": "ci: publish SHA-256 checksums with release artifacts\n\nGenerate sha256sums.txt in the release job and upload alongside tarballs\nso install.sh can verify binary integrity.",
          "timestamp": "2026-06-01T11:46:57+02:00",
          "tree_id": "b852bda5ec2e5f2ccf908341f8601786992aca18",
          "url": "https://github.com/helyos-labs/helyosd/commit/d53ded438857d1c61fe25b7a2c5b2b0b1b41d6df"
        },
        "date": 1780307710521,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6047,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 7673,
            "range": "± 333",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 90464,
            "range": "± 5115",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2961,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3899,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 200,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 200,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 206,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 221,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 341850,
            "range": "± 11022",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 565365,
            "range": "± 68166",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4872579,
            "range": "± 430404",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "a3c42193824078a5ac44f43bc9a49b4aa5702344",
          "message": "deps: bump nexa-core to v0.1.2 (parking_lot + serde_yml)",
          "timestamp": "2026-06-01T16:28:18+02:00",
          "tree_id": "d60342c7a95d60e3a838cd2b4852631c60dde1a2",
          "url": "https://github.com/helyos-labs/helyosd/commit/a3c42193824078a5ac44f43bc9a49b4aa5702344"
        },
        "date": 1780324702644,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6579,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8472,
            "range": "± 462",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 114040,
            "range": "± 10357",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3129,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4182,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 202,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 203,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 213,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 243,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 374148,
            "range": "± 20860",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 499453,
            "range": "± 56703",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4043080,
            "range": "± 470319",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "94f9254ac31c6e57c598281ff354ba9edeb37835",
          "message": "ci: add macOS to test matrix",
          "timestamp": "2026-06-01T23:05:20+02:00",
          "tree_id": "bba9a717f4371172a90b108388eb7da2be43ef15",
          "url": "https://github.com/helyos-labs/helyosd/commit/94f9254ac31c6e57c598281ff354ba9edeb37835"
        },
        "date": 1780348623813,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6855,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8273,
            "range": "± 531",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 107518,
            "range": "± 8837",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3276,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4279,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 194,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 195,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 204,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 231,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 491501,
            "range": "± 27313",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 503085,
            "range": "± 67093",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3749454,
            "range": "± 459082",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "committer": {
            "email": "nassime.abdiou@icloud.com",
            "name": "Nassime Abdiou",
            "username": "na2sime"
          },
          "distinct": true,
          "id": "48523f6a6a7864149807fda808a4404fc012b1d0",
          "message": "deps: bump nexa-core to v0.1.3",
          "timestamp": "2026-06-01T23:12:02+02:00",
          "tree_id": "bf04f2c25654f5486762346f1e4460d7cdaf0bb6",
          "url": "https://github.com/helyos-labs/helyosd/commit/48523f6a6a7864149807fda808a4404fc012b1d0"
        },
        "date": 1780348732068,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6118,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 7601,
            "range": "± 339",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 90814,
            "range": "± 5049",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2942,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3854,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 199,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 199,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 204,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 217,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 354348,
            "range": "± 14258",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 567732,
            "range": "± 47155",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4750453,
            "range": "± 467083",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1780914836307,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 7223,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8824,
            "range": "± 591",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 111671,
            "range": "± 9332",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3302,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4441,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 233,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 233,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 232,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 219,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 537852,
            "range": "± 35547",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 583595,
            "range": "± 50137",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4988867,
            "range": "± 521180",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1781524829355,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6855,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8706,
            "range": "± 553",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 108311,
            "range": "± 9196",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3315,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4276,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 207,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 209,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 224,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 214,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 511429,
            "range": "± 41203",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 480025,
            "range": "± 58752",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3748255,
            "range": "± 488553",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1782129010702,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6985,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8426,
            "range": "± 760",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 107896,
            "range": "± 9384",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3308,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4296,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 206,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 217,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 231,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 215,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 547582,
            "range": "± 56825",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 487629,
            "range": "± 62519",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3853783,
            "range": "± 476411",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1782730417880,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6980,
            "range": "± 137",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8534,
            "range": "± 548",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 108426,
            "range": "± 10050",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3349,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4328,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 204,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 206,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 219,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 214,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 521705,
            "range": "± 73850",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 493241,
            "range": "± 63601",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3847158,
            "range": "± 477434",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1783332776035,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 5320,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 7012,
            "range": "± 337",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 90542,
            "range": "± 6821",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2507,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3338,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 159,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 161,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 169,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 193,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 543569,
            "range": "± 956537",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 401142,
            "range": "± 48134",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3138006,
            "range": "± 552450",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1783933488323,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 7072,
            "range": "± 211",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8612,
            "range": "± 501",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 107841,
            "range": "± 8890",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3316,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4320,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 200,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 201,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 214,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 218,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 636558,
            "range": "± 83222",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 491393,
            "range": "± 56817",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3764783,
            "range": "± 592124",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1784537691852,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 7023,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8374,
            "range": "± 641",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 108575,
            "range": "± 8709",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3356,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4367,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 204,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 209,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 214,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 215,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 507661,
            "range": "± 28357",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 483609,
            "range": "± 57725",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3774238,
            "range": "± 384086",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1785145565722,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6867,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8348,
            "range": "± 503",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 107965,
            "range": "± 9309",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3322,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4295,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 202,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 206,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 210,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 216,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 509386,
            "range": "± 36458",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 502719,
            "range": "± 50979",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3783142,
            "range": "± 620346",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1785749990045,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6977,
            "range": "± 323",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8514,
            "range": "± 501",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 112334,
            "range": "± 9640",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3377,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4359,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 203,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 209,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 216,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 217,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 595052,
            "range": "± 73810",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 506816,
            "range": "± 57903",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3846444,
            "range": "± 473465",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1786346780235,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 7038,
            "range": "± 370",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8431,
            "range": "± 520",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 107091,
            "range": "± 9231",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3284,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4262,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 207,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 209,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 214,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 218,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 447382,
            "range": "± 33939",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 510899,
            "range": "± 68220",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4468026,
            "range": "± 470354",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1786949234887,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6159,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 7676,
            "range": "± 316",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 90526,
            "range": "± 5080",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2909,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3852,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 196,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 199,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 205,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 210,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 358266,
            "range": "± 11674",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 561044,
            "range": "± 49345",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4648787,
            "range": "± 469468",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1787554704798,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 4095,
            "range": "± 193",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 5478,
            "range": "± 443",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 68240,
            "range": "± 4938",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 1770,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 2439,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 119,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 119,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 126,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 910368,
            "range": "± 31077637",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 551556,
            "range": "± 138425",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3893439,
            "range": "± 266912",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1788179540492,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6791,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8081,
            "range": "± 442",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 113198,
            "range": "± 10374",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3107,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4086,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 205,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 209,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 215,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 235,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 365508,
            "range": "± 16514",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 497821,
            "range": "± 57552",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4176059,
            "range": "± 536221",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1788780427387,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 7075,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8523,
            "range": "± 487",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 108400,
            "range": "± 9686",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3317,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4281,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 202,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 203,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 211,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 216,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 518594,
            "range": "± 34923",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 500246,
            "range": "± 74643",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4515589,
            "range": "± 493780",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1789385849893,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6945,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8437,
            "range": "± 509",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 109237,
            "range": "± 9446",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3275,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4256,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 205,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 203,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 211,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 219,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 538496,
            "range": "± 44099",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 505004,
            "range": "± 65826",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3818029,
            "range": "± 472877",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1789991452650,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 4986,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 6503,
            "range": "± 424",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 79584,
            "range": "± 7193",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2253,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3007,
            "range": "± 249",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 149,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 149,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 153,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 171,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 583690,
            "range": "± 83594",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 538359,
            "range": "± 16248",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4253225,
            "range": "± 339647",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1790599549843,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 5190,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 6920,
            "range": "± 367",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 89833,
            "range": "± 7213",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2411,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3217,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 159,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 161,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 166,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 181,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 310178,
            "range": "± 1712636",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 387030,
            "range": "± 42593",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3112502,
            "range": "± 535012",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1791206820832,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 5635,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 7465,
            "range": "± 362",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 89120,
            "range": "± 5091",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2658,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3633,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 181,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 179,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 183,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 204,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 438480,
            "range": "± 19591",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 626322,
            "range": "± 14622",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 5038984,
            "range": "± 386614",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1791814618988,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 5187,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 6895,
            "range": "± 347",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 91673,
            "range": "± 7372",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2414,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3227,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 159,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 162,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 168,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 181,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 352360,
            "range": "± 1044683",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 381730,
            "range": "± 43532",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3025111,
            "range": "± 563381",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1792411042748,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6867,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8592,
            "range": "± 849",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 115737,
            "range": "± 10033",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3232,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4244,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 206,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 209,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 217,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 231,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 339350,
            "range": "± 12769",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 482385,
            "range": "± 56023",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4235658,
            "range": "± 469377",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1793016720736,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 5240,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 6972,
            "range": "± 362",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 90946,
            "range": "± 6598",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2488,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3283,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 160,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 162,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 168,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 182,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 326075,
            "range": "± 311007",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 380780,
            "range": "± 49751",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 3358616,
            "range": "± 368112",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1794839884296,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 6777,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8261,
            "range": "± 523",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 106873,
            "range": "± 9468",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3258,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4297,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 188,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 189,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 202,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 204,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 396784,
            "range": "± 27664",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 554708,
            "range": "± 91541",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4633448,
            "range": "± 734592",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1795454008524,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 7033,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 8370,
            "range": "± 569",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 108171,
            "range": "± 9954",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 3329,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 4375,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 192,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 191,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 200,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 210,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 399991,
            "range": "± 31852",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 520048,
            "range": "± 85015",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 5392587,
            "range": "± 778594",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "NA2SIME",
            "username": "na2sime",
            "email": "54268491+na2sime@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3b284ff0581b9b14b12a605a2d44fb20a04975b8",
          "message": "fix: atomic proxy-config writes, don't host-publish public ports, pass ACME email (#9)\n\n- the traefik/nginx/caddy backends write their config atomically (temp file + rename),\n  so the proxy's file watcher never reads a partial/garbled config mid-write\n- the Docker runtime only publishes a host port when one is requested; public\n  deployments are exposed on the container network only (no stray random host port)\n- the configured --acme-email is passed through to the orchestrator\n\nBumps to 0.3.3; depends on helyos-core 0.1.8.",
          "timestamp": "2026-06-08T10:05:53Z",
          "url": "https://github.com/helyos-labs/helyosd/commit/3b284ff0581b9b14b12a605a2d44fb20a04975b8"
        },
        "date": 1796062201020,
        "tool": "cargo",
        "benches": [
          {
            "name": "encrypt/64B",
            "value": 5156,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/1KB",
            "value": 6837,
            "range": "± 387",
            "unit": "ns/iter"
          },
          {
            "name": "encrypt/64KB",
            "value": 91279,
            "range": "± 7651",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/64B",
            "value": 2417,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "decrypt/1KB",
            "value": 3223,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/10",
            "value": 150,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/100",
            "value": 152,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dns_lookup/records/1000",
            "value": 159,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dns_register_deregister",
            "value": 169,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "insert_pod",
            "value": 339867,
            "range": "± 244648",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/100",
            "value": 399974,
            "range": "± 68720",
            "unit": "ns/iter"
          },
          {
            "name": "list_pods/1000",
            "value": 4107783,
            "range": "± 782083",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}