/* eslint-disable */
import twitterLogo from '@/assets/logos/twitter.svg';

const parameters = {
  complianceJobFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Compliance Job.Fields',
    id: 'compliance_job.fields',
    help: 'A comma separated list of ComplianceJob fields to display.',
    type: 'multiSelect',
    value: 'created_at,download_expires_at,download_url,id,name,resumable,status,type,upload_expires_at,upload_url',
    isQueryParameter: true,
    options: [
      {
        id: 'createdAt',
        text: 'Created At',
        value: 'created_at'
      },
      {
        id: 'downloadExpiresAt',
        text: 'Download Expires At',
        value: 'download_expires_at'
      },
      {
        id: 'downloadUrl',
        text: 'Download Url',
        value: 'download_url'
      },
      {
        id: 'id',
        text: 'Id',
        value: 'id'
      },
      {
        id: 'name',
        text: 'Name',
        value: 'name'
      },
      {
        id: 'resumable',
        text: 'Resumable',
        value: 'resumable'
      },
      {
        id: 'status',
        text: 'Status',
        value: 'status'
      },
      {
        id: 'type',
        text: 'Type',
        value: 'type'
      },
      {
        id: 'uploadExpiresAt',
        text: 'Upload Expires At',
        value: 'upload_expires_at'
      },
      {
        id: 'uploadUrl',
        text: 'Upload Url',
        value: 'upload_url'
      }
    ]
  },
  listExpansionsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Expansions',
    id: 'expansions',
    help: 'A comma separated list of fields to expand.',
    type: 'multiSelect',
    value: 'owner_id',
    isQueryParameter: true,
    options: [
      {
        id: 'ownerId',
        text: 'Owner Id',
        value: 'owner_id'
      }
    ]
  },
  listFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'List.Fields',
    id: 'list.fields',
    help: 'A comma separated list of List fields to display.',
    type: 'multiSelect',
    value: 'created_at,description,follower_count,id,member_count,name,owner_id,private',
    isQueryParameter: true,
    options: [
      {
        id: 'createdAt',
        text: 'Created At',
        value: 'created_at'
      },
      {
        id: 'description',
        text: 'Description',
        value: 'description'
      },
      {
        id: 'followerCount',
        text: 'Follower Count',
        value: 'follower_count'
      },
      {
        id: 'id',
        text: 'Id',
        value: 'id'
      },
      {
        id: 'memberCount',
        text: 'Member Count',
        value: 'member_count'
      },
      {
        id: 'name',
        text: 'Name',
        value: 'name'
      },
      {
        id: 'ownerId',
        text: 'Owner Id',
        value: 'owner_id'
      },
      {
        id: 'private',
        text: 'Private',
        value: 'private'
      }
    ]
  },
  mediaFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Media.Fields',
    id: 'media.fields',
    help: 'A comma separated list of Media fields to display.',
    type: 'multiSelect',
    value: 'alt_text,duration_ms,height,media_key,preview_image_url,public_metrics,type,url,variants,width',
    isQueryParameter: true,
    options: [
      {
        id: 'altText',
        text: 'Alt Text',
        value: 'alt_text'
      },
      {
        id: 'durationMs',
        text: 'Duration Ms',
        value: 'duration_ms'
      },
      {
        id: 'height',
        text: 'Height',
        value: 'height'
      },
      {
        id: 'mediaKey',
        text: 'Media Key',
        value: 'media_key'
      },
      {
        id: 'nonPublicMetrics',
        text: 'Non Public Metrics',
        value: 'non_public_metrics'
      },
      {
        id: 'organicMetrics',
        text: 'Organic Metrics',
        value: 'organic_metrics'
      },
      {
        id: 'previewImageUrl',
        text: 'Preview Image Url',
        value: 'preview_image_url'
      },
      {
        id: 'promotedMetrics',
        text: 'Promoted Metrics',
        value: 'promoted_metrics'
      },
      {
        id: 'publicMetrics',
        text: 'Public Metrics',
        value: 'public_metrics'
      },
      {
        id: 'type',
        text: 'Type',
        value: 'type'
      },
      {
        id: 'url',
        text: 'Url',
        value: 'url'
      },
      {
        id: 'variants',
        text: 'Variants',
        value: 'variants'
      },
      {
        id: 'width',
        text: 'Width',
        value: 'width'
      }
    ]
  },
  placeFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Place.Fields',
    id: 'place.fields',
    help: 'A comma separated list of Place fields to display.',
    type: 'multiSelect',
    value: 'contained_within,country,country_code,full_name,geo,id,name,place_type',
    isQueryParameter: true,
    options: [
      {
        id: 'containedWithin',
        text: 'Contained Within',
        value: 'contained_within'
      },
      {
        id: 'country',
        text: 'Country',
        value: 'country'
      },
      {
        id: 'countryCode',
        text: 'Country Code',
        value: 'country_code'
      },
      {
        id: 'fullName',
        text: 'Full Name',
        value: 'full_name'
      },
      {
        id: 'geo',
        text: 'Geo',
        value: 'geo'
      },
      {
        id: 'id',
        text: 'Id',
        value: 'id'
      },
      {
        id: 'name',
        text: 'Name',
        value: 'name'
      },
      {
        id: 'placeType',
        text: 'Place Type',
        value: 'place_type'
      }
    ]
  },
  pollFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Poll.Fields',
    id: 'poll.fields',
    help: 'A comma separated list of Poll fields to display.',
    type: 'multiSelect',
    value: 'duration_minutes,end_datetime,id,options,voting_status',
    isQueryParameter: true,
    options: [
      {
        id: 'durationMinutes',
        text: 'Duration Minutes',
        value: 'duration_minutes'
      },
      {
        id: 'endDatetime',
        text: 'End Datetime',
        value: 'end_datetime'
      },
      {
        id: 'id',
        text: 'Id',
        value: 'id'
      },
      {
        id: 'options',
        text: 'Options',
        value: 'options'
      },
      {
        id: 'votingStatus',
        text: 'Voting Status',
        value: 'voting_status'
      }
    ]
  },
  searchCountFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Search Count.Fields',
    id: 'search_count.fields',
    help: 'A comma separated list of SearchCount fields to display.',
    type: 'multiSelect',
    value: 'end,start,tweet_count',
    isQueryParameter: true,
    options: [
      {
        id: 'end',
        text: 'End',
        value: 'end'
      },
      {
        id: 'start',
        text: 'Start',
        value: 'start'
      },
      {
        id: 'tweetCount',
        text: 'Tweet Count',
        value: 'tweet_count'
      }
    ]
  },
  spaceExpansionsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Expansions',
    id: 'expansions',
    help: 'A comma separated list of fields to expand.',
    type: 'multiSelect',
    value: 'creator_id,host_ids,invited_user_ids,speaker_ids,topic_ids',
    isQueryParameter: true,
    options: [
      {
        id: 'creatorId',
        text: 'Creator Id',
        value: 'creator_id'
      },
      {
        id: 'hostIds',
        text: 'Host Ids',
        value: 'host_ids'
      },
      {
        id: 'invitedUserIds',
        text: 'Invited User Ids',
        value: 'invited_user_ids'
      },
      {
        id: 'speakerIds',
        text: 'Speaker Ids',
        value: 'speaker_ids'
      },
      {
        id: 'topicIds',
        text: 'Topic Ids',
        value: 'topic_ids'
      }
    ]
  },
  spaceFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Space.Fields',
    id: 'space.fields',
    help: 'A comma separated list of Space fields to display.',
    type: 'multiSelect',
    value: 'created_at,creator_id,ended_at,host_ids,id,invited_user_ids,is_ticketed,lang,participant_count,scheduled_start,speaker_ids,started_at,state,subscriber_count,title,topic_ids,updated_at',
    isQueryParameter: true,
    options: [
      {
        id: 'createdAt',
        text: 'Created At',
        value: 'created_at'
      },
      {
        id: 'creatorId',
        text: 'Creator Id',
        value: 'creator_id'
      },
      {
        id: 'endedAt',
        text: 'Ended At',
        value: 'ended_at'
      },
      {
        id: 'hostIds',
        text: 'Host Ids',
        value: 'host_ids'
      },
      {
        id: 'id',
        text: 'Id',
        value: 'id'
      },
      {
        id: 'invitedUserIds',
        text: 'Invited User Ids',
        value: 'invited_user_ids'
      },
      {
        id: 'isTicketed',
        text: 'Is Ticketed',
        value: 'is_ticketed'
      },
      {
        id: 'lang',
        text: 'Language',
        value: 'lang'
      },
      {
        id: 'participantCount',
        text: 'Participant Count',
        value: 'participant_count'
      },
      {
        id: 'scheduledStart',
        text: 'Scheduled Start',
        value: 'scheduled_start'
      },
      {
        id: 'speakerIds',
        text: 'Speaker Ids',
        value: 'speaker_ids'
      },
      {
        id: 'startedAt',
        text: 'Started At',
        value: 'started_at'
      },
      {
        id: 'state',
        text: 'State',
        value: 'state'
      },
      {
        id: 'subscriberCount',
        text: 'Subscriber Count',
        value: 'subscriber_count'
      },
      {
        id: 'title',
        text: 'Title',
        value: 'title'
      },
      {
        id: 'topicIds',
        text: 'Topic Ids',
        value: 'topic_ids'
      },
      {
        id: 'updatedAt',
        text: 'Updated At',
        value: 'updated_at'
      }
    ]
  },
  topicFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Topic.Fields',
    id: 'topic.fields',
    help: 'A comma separated list of Topic fields to display.',
    type: 'multiSelect',
    value: 'description,id,name',
    isQueryParameter: true,
    options: [
      {
        id: 'description',
        text: 'Description',
        value: 'description'
      },
      {
        id: 'id',
        text: 'Id',
        value: 'id'
      },
      {
        id: 'name',
        text: 'Name',
        value: 'name'
      }
    ]
  },
  tweetExpansionsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Expansions',
    id: 'expansions',
    help: 'A comma separated list of fields to expand.',
    type: 'multiSelect',
    value: 'attachments.media_keys,attachments.poll_ids,author_id,entities.mentions.username,geo.place_id,in_reply_to_user_id,referenced_tweets.id,referenced_tweets.id.author_id',
    isQueryParameter: true,
    options: [
      {
        id: 'attachmentsMediaKeys',
        text: 'Attachments.Media Keys',
        value: 'attachments.media_keys'
      },
      {
        id: 'attachmentsPollIds',
        text: 'Attachments.Poll Ids',
        value: 'attachments.poll_ids'
      },
      {
        id: 'authorId',
        text: 'Author Id',
        value: 'author_id'
      },
      {
        id: 'entities.mentions.username',
        text: 'Entities.Mentions.Username',
        value: 'entities.mentions.username'
      },
      {
        id: 'geoPlaceId',
        text: 'Geo.Place Id',
        value: 'geo.place_id'
      },
      {
        id: 'inReplyToUserId',
        text: 'In Reply To User Id',
        value: 'in_reply_to_user_id'
      },
      {
        id: 'referencedTweetsId',
        text: 'Referenced Tweets.Id',
        value: 'referenced_tweets.id'
      },
      {
        id: 'referencedTweetsIdAuthorId',
        text: 'Referenced Tweets.Id.Author Id',
        value: 'referenced_tweets.id.author_id'
      }
    ]
  },
  tweetFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Tweet.Fields',
    id: 'tweet.fields',
    help: 'A comma separated list of Tweet fields to display.',
    type: 'multiSelect',
    value: 'attachments,author_id,context_annotations,conversation_id,created_at,entities,geo,id,in_reply_to_user_id,lang,possibly_sensitive,public_metrics,referenced_tweets,reply_settings,source,text,withheld',
    isQueryParameter: true,
    options: [
      {
        id: 'attachments',
        text: 'Attachments',
        value: 'attachments'
      },
      {
        id: 'authorId',
        text: 'Author Id',
        value: 'author_id'
      },
      {
        id: 'contextAnnotations',
        text: 'Context Annotations',
        value: 'context_annotations'
      },
      {
        id: 'conversationId',
        text: 'Conversation Id',
        value: 'conversation_id'
      },
      {
        id: 'createdAt',
        text: 'Created At',
        value: 'created_at'
      },
      {
        id: 'entities',
        text: 'Entities',
        value: 'entities'
      },
      {
        id: 'geo',
        text: 'Geo',
        value: 'geo'
      },
      {
        id: 'id',
        text: 'Id',
        value: 'id'
      },
      {
        id: 'inReplyToUserId',
        text: 'In Reply To User Id',
        value: 'in_reply_to_user_id'
      },
      {
        id: 'lang',
        text: 'Language',
        value: 'lang'
      },
      {
        id: 'nonPublicMetrics',
        text: 'Non Public Metrics',
        value: 'non_public_metrics'
      },
      {
        id: 'organicMetrics',
        text: 'Organic Metrics',
        value: 'organic_metrics'
      },
      {
        id: 'possiblySensitive',
        text: 'Possibly Sensitive',
        value: 'possibly_sensitive'
      },
      {
        id: 'promotedMetrics',
        text: 'Promoted Metrics',
        value: 'promoted_metrics'
      },
      {
        id: 'publicMetrics',
        text: 'Public Metrics',
        value: 'public_metrics'
      },
      {
        id: 'referencedTweets',
        text: 'Referenced Tweets',
        value: 'referenced_tweets'
      },
      {
        id: 'replySettings',
        text: 'Reply Settings',
        value: 'reply_settings'
      },
      {
        id: 'source',
        text: 'Source',
        value: 'source'
      },
      {
        id: 'text',
        text: 'Text',
        value: 'text'
      },
      {
        id: 'withheld',
        text: 'Withheld',
        value: 'withheld'
      }
    ]
  },
  userExpansionsParameter: {
    hidden: true,
    isRequired: false,
    title: 'Expansions',
    id: 'expansions',
    help: 'A comma separated list of fields to expand.',
    type: 'multiSelect',
    value: 'pinned_tweet_id',
    isQueryParameter: true,
    options: [
      {
        id: 'pinnedTweetId',
        text: 'Pinned Tweet Id',
        value: 'pinned_tweet_id'
      }
    ]
  },
  userFieldsParameter: {
    hidden: true,
    isRequired: false,
    title: 'User.Fields',
    id: 'user.fields',
    help: 'A comma separated list of User fields to display.',
    type: 'multiSelect',
    value: 'created_at,description,entities,id,location,name,pinned_tweet_id,profile_image_url,protected,public_metrics,url,username,verified,withheld',
    isQueryParameter: true,
    options: [
      {
        id: 'createdAt',
        text: 'Created At',
        value: 'created_at'
      },
      {
        id: 'description',
        text: 'Description',
        value: 'description'
      },
      {
        id: 'entities',
        text: 'Entities',
        value: 'entities'
      },
      {
        id: 'id',
        text: 'Id',
        value: 'id'
      },
      {
        id: 'location',
        text: 'Location',
        value: 'location'
      },
      {
        id: 'name',
        text: 'Name',
        value: 'name'
      },
      {
        id: 'pinnedTweetId',
        text: 'Pinned Tweet Id',
        value: 'pinned_tweet_id'
      },
      {
        id: 'profileImageUrl',
        text: 'Profile Image Url',
        value: 'profile_image_url'
      },
      {
        id: 'protected',
        text: 'Protected',
        value: 'protected'
      },
      {
        id: 'publicMetrics',
        text: 'Public Metrics',
        value: 'public_metrics'
      },
      {
        id: 'url',
        text: 'Url',
        value: 'url'
      },
      {
        id: 'username',
        text: 'Username',
        value: 'username'
      },
      {
        id: 'verified',
        text: 'Verified',
        value: 'verified'
      },
      {
        id: 'withheld',
        text: 'Withheld',
        value: 'withheld'
      }
    ]
  }
};

export const actions = [
  {
    title: 'List lookup by List ID.',
    subtitle: 'Returns a List.',
    icon: twitterLogo,
    id: 'listLookupByListIdListsId',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the List.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.listFieldsParameter,
      parameters.listExpansionsParameter,
      parameters.userFieldsParameter
    ],
    queryFunction: (id) => `/2/lists/${id}`,
    keys: []
  },
  {
    title: 'Returns User objects that follow a List by the provided List ID',
    subtitle: 'Returns a list of Users that follow a List by the provided List ID',
    icon: twitterLogo,
    id: 'returnsUserObjectsThatFollowAListByTheProvidedListIdListsIdFollowers',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the List.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/lists/${id}/followers`,
    keys: []
  },
  {
    title: 'Returns User objects that are members of a List by the provided List ID.',
    subtitle: 'Returns a list of Users that are members of a List by the provided List ID.',
    icon: twitterLogo,
    id: 'returnsUserObjectsThatAreMembersOfAListByTheProvidedListIdListsIdMembers',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the List.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/lists/${id}/members`,
    keys: []
  },
  {
    title: 'List Tweets timeline by List ID.',
    subtitle: 'Returns a list of Tweets associated with the provided List ID.',
    icon: twitterLogo,
    id: 'listTweetsTimelineByListIdListsIdTweets',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the List.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: (id) => `/2/lists/${id}/tweets`,
    keys: []
  },
  {
    title: 'Space lookup up Space IDs',
    subtitle: 'Returns a variety of information about the Spaces specified by the requested IDs',
    icon: twitterLogo,
    id: 'spaceLookupUpSpaceIdsSpaces',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Ids',
        id: 'ids',
        help: 'The list of Space IDs to return.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.spaceFieldsParameter,
      parameters.spaceExpansionsParameter,
      parameters.userFieldsParameter,
      parameters.topicFieldsParameter
    ],
    queryFunction: () => `/2/spaces`,
    keys: []
  },
  {
    title: 'Space lookup by their creators',
    subtitle: 'Returns a variety of information about the Spaces created by the provided User IDs',
    icon: twitterLogo,
    id: 'spaceLookupByTheirCreatorsSpacesByCreatorIds',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'User Ids',
        id: 'user_ids',
        help: 'The IDs of Users to search through.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.spaceFieldsParameter,
      parameters.spaceExpansionsParameter,
      parameters.userFieldsParameter,
      parameters.topicFieldsParameter
    ],
    queryFunction: () => `/2/spaces/by/creator_ids`,
    keys: []
  },
  {
    title: 'Search for Spaces',
    subtitle: 'Returns Spaces that match the provided query.',
    icon: twitterLogo,
    id: 'searchForSpacesSpacesSearch',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'The search query.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'State',
        id: 'state',
        help: 'The state of Spaces to search for.',
        type: 'select',
        value: 'all',
        isQueryParameter: true,
        options: [
          {
            id: 'live',
            text: 'Live',
            value: 'live'
          },
          {
            id: 'scheduled',
            text: 'Scheduled',
            value: 'scheduled'
          },
          {
            id: 'all',
            text: 'All',
            value: 'all'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The number of results to return.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      parameters.spaceFieldsParameter,
      parameters.spaceExpansionsParameter,
      parameters.userFieldsParameter,
      parameters.topicFieldsParameter
    ],
    queryFunction: () => `/2/spaces/search`,
    keys: []
  },
  {
    title: 'Space lookup by Space ID',
    subtitle: 'Returns a variety of information about the Space specified by the requested ID',
    icon: twitterLogo,
    id: 'spaceLookupBySpaceIdSpacesId',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the Space to be retrieved.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.spaceFieldsParameter,
      parameters.spaceExpansionsParameter,
      parameters.userFieldsParameter,
      parameters.topicFieldsParameter
    ],
    queryFunction: (id) => `/2/spaces/${id}`,
    keys: []
  },
  {
    title: 'Retrieve the list of Users who purchased a ticket to the given space',
    subtitle: 'Retrieves the list of Users who purchased a ticket to the given space',
    icon: twitterLogo,
    id: 'retrieveTheListOfUsersWhoPurchasedATicketToTheGivenSpaceSpacesIdBuyers',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the Space to be retrieved.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/spaces/${id}/buyers`,
    keys: []
  },
  {
    title: 'Retrieve Tweets from a Space.',
    subtitle: 'Retrieves Tweets shared in the specified Space.',
    icon: twitterLogo,
    id: 'retrieveTweetsFromASpaceSpacesIdTweets',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the Space to be retrieved.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The number of Tweets to fetch from the provided space. If not provided, the value will default to the maximum of 100.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: (id) => `/2/spaces/${id}/tweets`,
    keys: []
  },
  {
    title: 'Tweet lookup by Tweet IDs',
    subtitle: 'Returns a variety of information about the Tweet specified by the requested ID.',
    icon: twitterLogo,
    id: 'tweetLookupByTweetIdsTweets',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Ids',
        id: 'ids',
        help: 'A comma separated list of Tweet IDs. Up to 100 are allowed in a single request.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: () => `/2/tweets`,
    keys: []
  },
  {
    title: 'Recent search',
    subtitle: 'Returns Tweets from the last 7 days that match a search query.',
    icon: twitterLogo,
    id: 'recentSearchTweetsSearchRecent',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Query',
        id: 'query',
        help: 'One query/rule/filter for matching Tweets. Refer to https://t.co/rulelength to identify the max query length.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start Time',
        id: 'start_time',
        help: 'YYYY-MM-DDTHH:mm:ssZ. The oldest UTC timestamp from which the Tweets will be provided. Timestamp is in second granularity and is inclusive (i.e. 12:00:01 includes the first second of the minute).',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'End Time',
        id: 'end_time',
        help: 'YYYY-MM-DDTHH:mm:ssZ. The newest, most recent UTC timestamp to which the Tweets will be provided. Timestamp is in second granularity and is exclusive (i.e. 12:00:01 excludes the first second of the minute).',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Since Id',
        id: 'since_id',
        help: 'Returns results with a Tweet ID greater than (that is, more recent than) the specified ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Until Id',
        id: 'until_id',
        help: 'Returns results with a Tweet ID less than (that is, older than) the specified ID.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of search results to be returned by a request.',
        type: 'number',
        value: '10',
        isQueryParameter: true,
        constraints: {
          minimum: 10,
          maximum: 100
        }
      },
      {
        isRequired: false,
        title: 'Next Token',
        id: 'next_token',
        help: 'This parameter is used to get the next \'page\' of results. The value used with the parameter is pulled directly from the response provided by the API, and should not be modified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results. The value used with the parameter is pulled directly from the response provided by the API, and should not be modified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Sort Order',
        id: 'sort_order',
        help: 'This order in which to return results.',
        type: 'select',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'recency',
            text: 'Recency',
            value: 'recency'
          },
          {
            id: 'relevancy',
            text: 'Relevancy',
            value: 'relevancy'
          }
        ]
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: () => `/2/tweets/search/recent`,
    keys: []
  },
  {
    title: 'Tweet lookup by Tweet ID',
    subtitle: 'Returns a variety of information about the Tweet specified by the requested ID.',
    icon: twitterLogo,
    id: 'tweetLookupByTweetIdTweetsId',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'A single Tweet ID.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: (id) => `/2/tweets/${id}`,
    keys: []
  },
  {
    title: 'Returns User objects that have liked the provided Tweet ID',
    subtitle: 'Returns a list of Users that have liked the provided Tweet ID',
    icon: twitterLogo,
    id: 'returnsUserObjectsThatHaveLikedTheProvidedTweetIdTweetsIdLikingUsers',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'A single Tweet ID.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/tweets/${id}/liking_users`,
    keys: []
  },
  {
    title: 'Retrieve Tweets that quote a Tweet.',
    subtitle: 'Returns a variety of information about each Tweet that quotes the Tweet specified by the requested ID.',
    icon: twitterLogo,
    id: 'retrieveTweetsThatQuoteATweetTweetsIdQuoteTweets',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'A single Tweet ID.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results to be returned.',
        type: 'number',
        value: '10',
        isQueryParameter: true,
        constraints: {
          minimum: 10,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude',
        id: 'exclude',
        help: 'The set of entities to exclude (e.g. \'replies\' or \'retweets\').',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'replies',
            text: 'Replies',
            value: 'replies'
          },
          {
            id: 'retweets',
            text: 'Retweets',
            value: 'retweets'
          }
        ]
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: (id) => `/2/tweets/${id}/quote_tweets`,
    keys: []
  },
  {
    title: 'Returns User objects that have retweeted the provided Tweet ID',
    subtitle: 'Returns a list of Users that have retweeted the provided Tweet ID',
    icon: twitterLogo,
    id: 'returnsUserObjectsThatHaveRetweetedTheProvidedTweetIdTweetsIdRetweetedBy',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'A single Tweet ID.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/tweets/${id}/retweeted_by`,
    keys: []
  },
  {
    title: 'User lookup by IDs',
    subtitle: 'This endpoint returns information about Users. Specify Users by their ID.',
    icon: twitterLogo,
    id: 'userLookupByIdsUsers',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Ids',
        id: 'ids',
        help: 'A list of User IDs, comma-separated. You can specify up to 100 IDs.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: () => `/2/users`,
    keys: []
  },
  {
    title: 'User lookup by usernames',
    subtitle: 'This endpoint returns information about Users. Specify Users by their username.',
    icon: twitterLogo,
    id: 'userLookupByUsernamesUsersBy',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Usernames',
        id: 'usernames',
        help: 'A list of usernames, comma-separated.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: () => `/2/users/by`,
    keys: []
  },
  {
    title: 'User lookup by username',
    subtitle: 'This endpoint returns information about a User. Specify User by username.',
    icon: twitterLogo,
    id: 'userLookupByUsernameUsersByUsernameUsername',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Username',
        id: 'username',
        help: 'A username.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (username) => `/2/users/by/username/${username}`,
    keys: []
  },
  {
    title: 'User lookup me',
    subtitle: 'This endpoint returns information about the requesting User.',
    icon: twitterLogo,
    id: 'userLookupMeUsersMe',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: () => `/2/users/me`,
    keys: []
  },
  {
    title: 'User lookup by ID',
    subtitle: 'This endpoint returns information about a User. Specify User by ID.',
    icon: twitterLogo,
    id: 'userLookupByIdUsersId',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the User to lookup.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}`,
    keys: []
  },
  {
    title: 'Returns User objects that are blocked by provided User ID',
    subtitle: 'Returns a list of Users that are blocked by the provided User ID',
    icon: twitterLogo,
    id: 'returnsUserObjectsThatAreBlockedByProvidedUserIdUsersIdBlocking',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the authenticated source User for whom to return results.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: null,
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 1000
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/blocking`,
    keys: []
  },
  {
    title: 'Bookmarks by User',
    subtitle: 'Returns Tweet objects that have been bookmarked by the requesting User',
    icon: twitterLogo,
    id: 'bookmarksByUserUsersIdBookmarks',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the authenticated source User for whom to return results.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: null,
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/bookmarks`,
    keys: []
  },
  {
    title: 'Get User\'s Followed Lists',
    subtitle: 'Returns a User\'s followed Lists.',
    icon: twitterLogo,
    id: 'getUserSFollowedListsUsersIdFollowedLists',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the User to lookup.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.listFieldsParameter,
      parameters.listExpansionsParameter,
      parameters.userFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/followed_lists`,
    keys: []
  },
  {
    title: 'Returns User objects that follow a List by the provided User ID',
    subtitle: 'Returns a list of Users that follow the provided User ID',
    icon: twitterLogo,
    id: 'returnsUserObjectsThatFollowAListByTheProvidedUserIdUsersIdFollowers',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the User to lookup.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: null,
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 1000
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/followers`,
    keys: []
  },
  {
    title: 'Following by User ID',
    subtitle: 'Returns a list of Users that are being followed by the provided User ID',
    icon: twitterLogo,
    id: 'followingByUserIdUsersIdFollowing',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the User to lookup.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: null,
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 1000
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/following`,
    keys: []
  },
  {
    title: 'Returns Tweet objects liked by the provided User ID',
    subtitle: 'Returns a list of Tweets liked by the provided User ID',
    icon: twitterLogo,
    id: 'returnsTweetObjectsLikedByTheProvidedUserIdUsersIdLikedTweets',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the User to lookup.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: null,
        isQueryParameter: true,
        constraints: {
          minimum: 5,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/liked_tweets`,
    keys: []
  },
  {
    title: 'Get a User\'s List Memberships',
    subtitle: 'Get a User\'s List Memberships.',
    icon: twitterLogo,
    id: 'getAUserSListMembershipsUsersIdListMemberships',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the User to lookup.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.listFieldsParameter,
      parameters.listExpansionsParameter,
      parameters.userFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/list_memberships`,
    keys: []
  },
  {
    title: 'User mention timeline by User ID',
    subtitle: 'Returns Tweet objects that mention username associated to the provided User ID',
    icon: twitterLogo,
    id: 'userMentionTimelineByUserIdUsersIdMentions',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the User to lookup.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Since Id',
        id: 'since_id',
        help: 'The minimum Tweet ID to be included in the result set. This parameter takes precedence over start_time if both are specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Until Id',
        id: 'until_id',
        help: 'The maximum Tweet ID to be included in the result set. This parameter takes precedence over end_time if both are specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: null,
        isQueryParameter: true,
        constraints: {
          minimum: 5,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Start Time',
        id: 'start_time',
        help: 'YYYY-MM-DDTHH:mm:ssZ. The earliest UTC timestamp from which the Tweets will be provided. The since_id parameter takes precedence if it is also specified.',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'End Time',
        id: 'end_time',
        help: 'YYYY-MM-DDTHH:mm:ssZ. The latest UTC timestamp to which the Tweets will be provided. The until_id parameter takes precedence if it is also specified.',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/mentions`,
    keys: []
  },
  {
    title: 'Returns User objects that are muted by the provided User ID',
    subtitle: 'Returns a list of Users that are muted by the provided User ID',
    icon: twitterLogo,
    id: 'returnsUserObjectsThatAreMutedByTheProvidedUserIdUsersIdMuting',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the authenticated source User for whom to return results.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 1000
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.userFieldsParameter,
      parameters.userExpansionsParameter,
      parameters.tweetFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/muting`,
    keys: []
  },
  {
    title: 'Get a User\'s Owned Lists',
    subtitle: 'Get a User\'s Owned Lists.',
    icon: twitterLogo,
    id: 'getAUserSOwnedListsUsersIdOwnedLists',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the User to lookup.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: '100',
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get a specified \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      parameters.listFieldsParameter,
      parameters.listExpansionsParameter,
      parameters.userFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/owned_lists`,
    keys: []
  },
  {
    title: 'Get a User\'s Pinned Lists',
    subtitle: 'Get a User\'s Pinned Lists.',
    icon: twitterLogo,
    id: 'getAUserSPinnedListsUsersIdPinnedLists',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the authenticated source User for whom to return results.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      parameters.listFieldsParameter,
      parameters.listExpansionsParameter,
      parameters.userFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/pinned_lists`,
    keys: []
  },
  {
    title: 'User home timeline by User ID',
    subtitle: 'Returns Tweet objects that appears in the provided User ID\'s home timeline',
    icon: twitterLogo,
    id: 'userHomeTimelineByUserIdUsersIdTimelinesReverseChronological',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the authenticated source User to list Reverse Chronological Timeline Tweets of.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Since Id',
        id: 'since_id',
        help: 'The minimum Tweet ID to be included in the result set. This parameter takes precedence over start_time if both are specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Until Id',
        id: 'until_id',
        help: 'The maximum Tweet ID to be included in the result set. This parameter takes precedence over end_time if both are specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: null,
        isQueryParameter: true,
        constraints: {
          minimum: 1,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude',
        id: 'exclude',
        help: 'The set of entities to exclude (e.g. \'replies\' or \'retweets\').',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'replies',
            text: 'Replies',
            value: 'replies'
          },
          {
            id: 'retweets',
            text: 'Retweets',
            value: 'retweets'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Start Time',
        id: 'start_time',
        help: 'YYYY-MM-DDTHH:mm:ssZ. The earliest UTC timestamp from which the Tweets will be provided. The since_id parameter takes precedence if it is also specified.',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'End Time',
        id: 'end_time',
        help: 'YYYY-MM-DDTHH:mm:ssZ. The latest UTC timestamp to which the Tweets will be provided. The until_id parameter takes precedence if it is also specified.',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/timelines/reverse_chronological`,
    keys: []
  },
  {
    title: 'User Tweets timeline by User ID',
    subtitle: 'Returns a list of Tweets authored by the provided User ID',
    icon: twitterLogo,
    id: 'userTweetsTimelineByUserIdUsersIdTweets',
    backButtonId: 'twitter',
    hasConfig: true,
    children: [
      {
        isRequired: true,
        title: 'Id',
        id: 'id',
        help: 'The ID of the User to lookup.',
        type: 'text',
        value: null,
        isQueryParameter: false
      },
      {
        isRequired: false,
        title: 'Since Id',
        id: 'since_id',
        help: 'The minimum Tweet ID to be included in the result set. This parameter takes precedence over start_time if both are specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Until Id',
        id: 'until_id',
        help: 'The maximum Tweet ID to be included in the result set. This parameter takes precedence over end_time if both are specified.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Max Results',
        id: 'max_results',
        help: 'The maximum number of results.',
        type: 'number',
        value: null,
        isQueryParameter: true,
        constraints: {
          minimum: 5,
          maximum: 100
        }
      },
      {
        hidden: true,
        isRequired: false,
        title: 'Pagination Token',
        id: 'pagination_token',
        help: 'This parameter is used to get the next \'page\' of results.',
        type: 'text',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'Exclude',
        id: 'exclude',
        help: 'The set of entities to exclude (e.g. \'replies\' or \'retweets\').',
        type: 'multiSelect',
        value: null,
        isQueryParameter: true,
        options: [
          {
            id: 'replies',
            text: 'Replies',
            value: 'replies'
          },
          {
            id: 'retweets',
            text: 'Retweets',
            value: 'retweets'
          }
        ]
      },
      {
        isRequired: false,
        title: 'Start Time',
        id: 'start_time',
        help: 'YYYY-MM-DDTHH:mm:ssZ. The earliest UTC timestamp from which the Tweets will be provided. The since_id parameter takes precedence if it is also specified.',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      {
        isRequired: false,
        title: 'End Time',
        id: 'end_time',
        help: 'YYYY-MM-DDTHH:mm:ssZ. The latest UTC timestamp to which the Tweets will be provided. The until_id parameter takes precedence if it is also specified.',
        type: 'date',
        value: null,
        isQueryParameter: true
      },
      parameters.tweetFieldsParameter,
      parameters.tweetExpansionsParameter,
      parameters.mediaFieldsParameter,
      parameters.pollFieldsParameter,
      parameters.userFieldsParameter,
      parameters.placeFieldsParameter
    ],
    queryFunction: (id) => `/2/users/${id}/tweets`,
    keys: []
  }
];

export const insert = {
  title: 'Twitter',
  subtitle: 'Query Twitters social sphere for tweets, profiles and more.',
  icon: twitterLogo,
  id: 'twitter',
  backButtonId: 'insert',
  children: actions
};

export const configs = [...actions.map((act) => act.children)];
