# Matomo BraveDetector Plugin

## Description

This is a simple plugin that forces the tracking of Brave browsers by overwriting the User Agent sent with each tracking request when the Brave browser is detected.

## Do I still need this plugin?

Most websites that use HTTPS don't. Matomo already recognises Brave there from the client hints the browser sends, and current versions of Brave on iOS include "Brave" in their user agent.

This plugin is still useful if:

- your website doesn't use HTTPS, because browsers don't provide client hints there
- you want older versions of Brave on iOS to be recognised

## Requirements

Version 6 of this plugin requires Matomo 6. For Matomo 5, use version 0.1.3.
